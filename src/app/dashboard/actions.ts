"use server";

import { prisma } from "@/lib/prisma";
import type {
  DocumentCategory,
  NotificationChannel,
  NotificationType,
} from "@prisma/client";
import crypto from "node:crypto";
import { PACK_TEMPLATES } from "@/lib/packTemplates";
import { analyzeDocument } from "@/lib/docAnalysis";
import { getStorage } from "@/lib/storage";

import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function getOrCreateDemoUser() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function uploadDocument(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const file = formData.get("file");
  const categoryRaw = formData.get("category") as string | null;
  const category =
    categoryRaw && categoryRaw !== ""
      ? (categoryRaw as DocumentCategory)
      : null;
  const title = (formData.get("title") as string | null) ?? "";
  const description = (formData.get("description") as string | null) ?? "";
  const documentId = formData.get("documentId") as string | null;
  const packId = formData.get("packId") as string | null;
  const requirementId = formData.get("requirementId") as string | null;

  if (!file || !(file instanceof File)) {
    throw new Error("A document file is required.");
  }

  const recentUploads = await prisma.document.count({
    where: {
      userId: user.id,
      createdAt: {
        gte: new Date(Date.now() - 15 * 60 * 1000),
      },
    },
  });

  if (recentUploads >= 50) {
    throw new Error(
      "You have uploaded many documents recently. Please wait a few minutes before uploading more.",
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const extension = file.name.includes(".")
    ? `.${file.name.split(".").pop()}`
    : undefined;

  const storage = getStorage();
  const { key: storagePath } = await storage.save({
    body: buffer,
    contentType: file.type || "application/octet-stream",
    extension,
  });

  const mimeType = file.type || "application/octet-stream";

  const analysis = await analyzeDocument(
    // For local driver this is still a file path; for remote storage the
    // implementation may change to use signed URLs or buffers instead.
    process.cwd() + "/" + storagePath,
    {
      mimeType,
      originalFilename: file.name,
    },
  );

  const effectiveCategory: DocumentCategory =
    category ?? analysis.categoryGuess ?? "OTHER";

  let targetDocumentId: string;

  if (documentId) {
    const existing = await prisma.document.findFirst({
      where: { id: documentId, userId: user.id },
    });

    if (!existing) {
      throw new Error("Document not found.");
    }

    await prisma.documentVersion.create({
      data: {
        documentId: existing.id,
        storagePath,
        mimeType,
        sizeBytes: buffer.byteLength,
        issuer: analysis.issuerGuess ?? existing.issuer,
        extractedText: analysis.text,
        issuedDate: analysis.issuedDate ?? existing.issuedDate,
        validUntil: analysis.validUntil ?? existing.validUntil,
      },
    });

    const updated = await prisma.document.update({
      where: { id: existing.id },
      data: {
        title: title || existing.title,
        description: description || existing.description,
        category: effectiveCategory,
        originalFilename: file.name,
        storagePath,
        mimeType,
        sizeBytes: buffer.byteLength,
        issuer: analysis.issuerGuess ?? existing.issuer,
        extractedText: analysis.text ?? existing.extractedText,
        issuedDate: analysis.issuedDate ?? existing.issuedDate,
        validUntil: analysis.validUntil ?? existing.validUntil,
      },
    });

    targetDocumentId = updated.id;
  } else {
    const created = await prisma.document.create({
      data: {
        userId: user.id,
        title: title || file.name,
        description: description || null,
        category: effectiveCategory,
        originalFilename: file.name,
        storagePath,
        mimeType,
        sizeBytes: buffer.byteLength,
        issuer: analysis.issuerGuess ?? null,
        extractedText: analysis.text ?? null,
        issuedDate: analysis.issuedDate ?? null,
        validUntil: analysis.validUntil ?? null,
      },
    });

    await prisma.documentVersion.create({
      data: {
        documentId: created.id,
        storagePath,
        mimeType,
        sizeBytes: buffer.byteLength,
        issuer: analysis.issuerGuess ?? null,
        extractedText: analysis.text ?? null,
        issuedDate: analysis.issuedDate ?? null,
        validUntil: analysis.validUntil ?? null,
      },
    });

    targetDocumentId = created.id;
  }

  if (packId && requirementId) {
    const pack = await prisma.pack.findFirst({
      where: { id: packId, userId: user.id },
    });

    if (pack) {
      const requirement = await prisma.packRequirement.findFirst({
        where: { id: requirementId, packId: pack.id },
      });

      if (requirement) {
        const existingLink = await prisma.packDocument.findFirst({
          where: {
            packId: pack.id,
            requirementId: requirement.id,
            documentId: targetDocumentId,
          },
        });

        if (!existingLink) {
          await prisma.packDocument.create({
            data: {
              packId: pack.id,
              requirementId: requirement.id,
              documentId: targetDocumentId,
            },
          });
        }
      }
    }
  }

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      event: documentId ? "DOCUMENT_VERSION_UPLOAD" : "DOCUMENT_UPLOAD",
      documentId: targetDocumentId,
    },
  });
}

export async function createPack(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const name = (formData.get("name") as string | null)?.trim();
  const purpose = (formData.get("purpose") as string | null)?.trim();
  const templateKeyRaw = (formData.get("templateKey") as string | null) ?? "";
  const templateKey = templateKeyRaw || null;

  if (!name) {
    throw new Error("Pack name is required.");
  }

  let staticTemplate:
    | (typeof PACK_TEMPLATES)[number]
    | undefined;
  let userTemplate:
    | {
        id: string;
        name: string;
        description: string | null;
        requirements: {
          label: string;
          description: string | null;
          category: DocumentCategory;
          requiredCount: number;
          isOptional: boolean;
          position: number;
        }[];
      }
    | undefined;

  if (templateKey) {
    if (templateKey.startsWith("user:")) {
      const templateId = templateKey.slice("user:".length);
      const dbTemplate = await prisma.userTemplate.findFirst({
        where: { id: templateId, userId: user.id },
        include: {
          requirements: {
            orderBy: { position: "asc" },
          },
        },
      });

      if (dbTemplate) {
        userTemplate = {
          id: dbTemplate.id,
          name: dbTemplate.name,
          description: dbTemplate.description,
          requirements: dbTemplate.requirements,
        };
      }
    } else {
      staticTemplate = PACK_TEMPLATES.find((t) => t.key === templateKey);
    }
  }

  const pack = await prisma.pack.create({
    data: {
      userId: user.id,
      name,
      purpose:
        purpose ||
        staticTemplate?.defaultPurpose ||
        userTemplate?.description ||
        null,
      templateKey: templateKey,
    },
  });

  if (staticTemplate && staticTemplate.requirements.length > 0) {
    await prisma.packRequirement.createMany({
      data: staticTemplate.requirements.map((req, index) => ({
        packId: pack.id,
        label: req.label,
        category: req.category,
        requiredCount: req.requiredCount ?? 1,
        isOptional: req.isOptional ?? false,
        priority: req.priority ?? 0,
        maxAgeDays: req.maxAgeDays ?? null,
        position: index,
      })),
    });
  } else if (userTemplate && userTemplate.requirements.length > 0) {
    await prisma.packRequirement.createMany({
      data: userTemplate.requirements.map((req) => ({
        packId: pack.id,
        label: req.label,
        category: req.category,
        requiredCount: req.requiredCount,
        isOptional: req.isOptional,
        position: req.position,
      })),
    });
  }
}

export async function addPackRequirement(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const packId = formData.get("packId") as string | null;
  const label = (formData.get("label") as string | null)?.trim();
  const category = formData.get("category") as DocumentCategory | null;
  const requiredCountRaw = (formData.get("requiredCount") as string | null) ?? "1";
  const isOptional = formData.get("isOptional") === "on";
  const priorityRaw = (formData.get("priority") as string | null) ?? "0";
  const maxAgeDaysRaw = (formData.get("maxAgeDays") as string | null) ?? "";

  if (!packId) {
    throw new Error("Pack is required.");
  }

  if (!label) {
    throw new Error("Requirement label is required.");
  }

  if (!category) {
    throw new Error("Requirement type is required.");
  }

  const pack = await prisma.pack.findFirst({
    where: { id: packId, userId: user.id },
  });

  if (!pack) {
    throw new Error("Pack not found.");
  }

  const existingCount = await prisma.packRequirement.count({
    where: { packId: pack.id },
  });

  const requiredCount = Math.max(1, Number.parseInt(requiredCountRaw, 10) || 1);
  const priority = Number.isNaN(Number.parseInt(priorityRaw, 10))
    ? 0
    : Number.parseInt(priorityRaw, 10);
  const maxAgeDays =
    maxAgeDaysRaw.trim() === ""
      ? null
      : Number.parseInt(maxAgeDaysRaw, 10) || null;

  await prisma.packRequirement.create({
    data: {
      packId: pack.id,
      label,
      category,
      requiredCount,
      isOptional,
      priority,
      maxAgeDays,
      position: existingCount,
    },
  });
}

export async function linkDocumentToRequirement(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const packId = formData.get("packId") as string | null;
  const requirementId = formData.get("requirementId") as string | null;
  const documentId = formData.get("documentId") as string | null;

  if (!packId || !requirementId || !documentId) {
    throw new Error("Pack, requirement and document are required.");
  }

  const pack = await prisma.pack.findFirst({
    where: { id: packId, userId: user.id },
  });

  if (!pack) {
    throw new Error("Pack not found.");
  }

  const requirement = await prisma.packRequirement.findFirst({
    where: { id: requirementId, packId: pack.id },
  });

  if (!requirement) {
    throw new Error("Requirement not found.");
  }

  const document = await prisma.document.findFirst({
    where: { id: documentId, userId: user.id },
  });

  if (!document) {
    throw new Error("Document not found.");
  }

  const existingLink = await prisma.packDocument.findFirst({
    where: {
      packId: pack.id,
      requirementId: requirement.id,
      documentId: document.id,
    },
  });

  if (!existingLink) {
    await prisma.packDocument.create({
      data: {
        packId: pack.id,
        requirementId: requirement.id,
        documentId: document.id,
      },
    });
  }
}

export async function getDashboardData() {
  const user = await getOrCreateDemoUser();

  const [documents, packs, userTemplates] = await Promise.all([
    prisma.document.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        versions: {
          orderBy: { createdAt: "desc" },
          take: 2,
        },
        _count: {
          select: { packLinks: true, versions: true },
        },
      },
    }),
    prisma.pack.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        requirements: true,
        documents: true,
      },
    }),
    prisma.userTemplate.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { requirements: true },
        },
      },
    }),
  ]);

  const userTemplateMap = new Map(
    userTemplates.map((t) => [t.id, t]),
  );

  const packsWithReadiness = packs.map((pack) => {
    const requirements = pack.requirements;
    const links = pack.documents;

    let totalRequiredUnits = 0;
    let completedUnits = 0;

    for (const requirement of requirements) {
      const requiredCount = requirement.requiredCount || 1;
      const attachedCount = links.filter(
        (link) => link.requirementId === requirement.id,
      ).length;

      if (!requirement.isOptional) {
        totalRequiredUnits += requiredCount;
        completedUnits += Math.min(attachedCount, requiredCount);
      }
    }

    const readiness =
      totalRequiredUnits === 0
        ? 0
        : Math.round((completedUnits / totalRequiredUnits) * 100);

    let templateLabel: string | null = null;

    if (pack.templateKey) {
      if (pack.templateKey.startsWith("user:")) {
        const templateId = pack.templateKey.slice("user:".length);
        const t = userTemplateMap.get(templateId);
        templateLabel = t?.name ?? "Custom template";
      } else {
        const staticTemplate = PACK_TEMPLATES.find(
          (t) => t.key === pack.templateKey,
        );
        templateLabel = staticTemplate?.name ?? null;
      }
    }

    return {
      ...pack,
      readiness,
      templateLabel,
    };
  });

  return {
    user,
    documents,
    packs: packsWithReadiness,
    userTemplates,
  };
}

export async function savePackAsTemplate(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const packId = formData.get("packId") as string | null;
  const templateNameRaw = (formData.get("templateName") as string | null) ?? "";
  const descriptionRaw =
    (formData.get("templateDescription") as string | null) ?? "";

  if (!packId) {
    throw new Error("Pack is required.");
  }

  const pack = await prisma.pack.findFirst({
    where: { id: packId, userId: user.id },
    include: {
      requirements: {
        orderBy: { position: "asc" },
      },
    },
  });

  if (!pack) {
    throw new Error("Pack not found.");
  }

  const templateName = templateNameRaw.trim() || pack.name;
  const description = descriptionRaw.trim() || pack.purpose || null;

  const template = await prisma.userTemplate.create({
    data: {
      userId: user.id,
      name: templateName,
      description,
    },
  });

  if (pack.requirements.length > 0) {
    await prisma.userTemplateRequirement.createMany({
      data: pack.requirements.map((req) => ({
        templateId: template.id,
        label: req.label,
        description: req.description,
        category: req.category,
        requiredCount: req.requiredCount,
        isOptional: req.isOptional,
        position: req.position,
      })),
    });
  }
}

export async function renameUserTemplate(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const templateId = formData.get("templateId") as string | null;
  const nameRaw = (formData.get("name") as string | null) ?? "";
  const descriptionRaw =
    (formData.get("description") as string | null) ?? "";

  if (!templateId) {
    throw new Error("Template is required.");
  }

  const template = await prisma.userTemplate.findFirst({
    where: { id: templateId, userId: user.id },
  });

  if (!template) {
    throw new Error("Template not found.");
  }

  const name = nameRaw.trim() || template.name;
  const description = descriptionRaw.trim() || null;

  await prisma.userTemplate.update({
    where: { id: template.id },
    data: {
      name,
      description,
    },
  });
}

export async function deleteUserTemplate(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const templateId = formData.get("templateId") as string | null;

  if (!templateId) {
    throw new Error("Template is required.");
  }

  const template = await prisma.userTemplate.findFirst({
    where: { id: templateId, userId: user.id },
  });

  if (!template) {
    throw new Error("Template not found.");
  }

  await prisma.userTemplateRequirement.deleteMany({
    where: { templateId: template.id },
  });

  await prisma.userTemplate.delete({
    where: { id: template.id },
  });
}

export async function scheduleReminder(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const targetType = (formData.get("targetType") as string) ?? "pack";
  const targetId = (formData.get("targetId") as string | null)?.trim();
  const dueAtRaw = (formData.get("dueAt") as string | null)?.trim();
  const channel =
    (formData.get("channel") as NotificationChannel | null) ?? "EMAIL";
  const type =
    (formData.get("type") as NotificationType | null) ?? "PACK_SUBMISSION";
  const messageRaw = (formData.get("message") as string | null) ?? "";

  if (!targetId) {
    throw new Error("Target is required.");
  }

  if (!dueAtRaw) {
    throw new Error("Due date is required.");
  }

  const dueAt = new Date(dueAtRaw);
  if (Number.isNaN(dueAt.getTime())) {
    throw new Error("Invalid due date.");
  }

  let packId: string | null = null;
  let documentId: string | null = null;

  if (targetType === "document") {
    const document = await prisma.document.findFirst({
      where: { id: targetId, userId: user.id },
    });

    if (!document) {
      throw new Error("Document not found.");
    }

    documentId = document.id;
  } else {
    const pack = await prisma.pack.findFirst({
      where: { id: targetId, userId: user.id },
    });

    if (!pack) {
      throw new Error("Pack not found.");
    }

    packId = pack.id;
  }

  const message =
    messageRaw.trim() ||
    (targetType === "document"
      ? "Document expiry reminder"
      : "Pack submission reminder");

  await prisma.notificationLog.create({
    data: {
      userId: user.id,
      type,
      channel,
      message,
      dueAt,
      packId,
      documentId,
    },
  });
}

export async function updatePackStatus(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const packId = formData.get("packId") as string | null;
  const statusRaw = (formData.get("status") as string | null) ?? "";
  const targetSubmissionDateRaw =
    (formData.get("targetSubmissionDate") as string | null) ?? "";
  const submissionReminderDaysRaw =
    (formData.get("submissionReminderDays") as string | null) ?? "";

  if (!packId) {
    throw new Error("Pack is required.");
  }

  if (!statusRaw) {
    throw new Error("Status is required.");
  }

  const pack = await prisma.pack.findFirst({
    where: { id: packId, userId: user.id },
  });

  if (!pack) {
    throw new Error("Pack not found.");
  }

  const allowedStatuses = [
    "DRAFT",
    "READY_TO_SUBMIT",
    "SUBMITTED",
    "APPROVED",
    "REJECTED",
  ] as const;

  if (!allowedStatuses.includes(statusRaw as (typeof allowedStatuses)[number])) {
    throw new Error("Invalid status.");
  }

  const now = new Date();

  const data: {
    status: typeof allowedStatuses[number];
    submittedAt?: Date | null;
    approvedAt?: Date | null;
    rejectedAt?: Date | null;
    targetSubmissionDate?: Date | null;
    submissionReminderDays?: number | null;
  } = {
    status: statusRaw as (typeof allowedStatuses)[number],
  };

  if (statusRaw === "SUBMITTED" && !pack.submittedAt) {
    data.submittedAt = now;
  }

  if (statusRaw === "APPROVED" && !pack.approvedAt) {
    data.approvedAt = now;
  }

  if (statusRaw === "REJECTED" && !pack.rejectedAt) {
    data.rejectedAt = now;
  }

  if (targetSubmissionDateRaw.trim() !== "") {
    const date = new Date(targetSubmissionDateRaw);
    // eslint-disable-next-line no-restricted-globals
    data.targetSubmissionDate = isNaN(date.getTime()) ? null : date;
  } else {
    data.targetSubmissionDate = null;
  }

  if (submissionReminderDaysRaw.trim() !== "") {
    const days = Number.parseInt(submissionReminderDaysRaw, 10);
    data.submissionReminderDays =
      Number.isFinite(days) && days > 0 ? days : null;
  } else {
    data.submissionReminderDays = null;
  }

  await prisma.pack.update({
    where: { id: pack.id },
    data,
  });
}

export async function createPackShare(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const packId = formData.get("packId") as string | null;
  const emailRaw = (formData.get("email") as string | null) ?? "";
  const roleRaw = (formData.get("role") as string | null) ?? "VIEWER";
  const expiresInRaw = (formData.get("expiresInDays") as string | null) ?? "";
  const maxDownloadsRaw = (formData.get("maxDownloads") as string | null) ?? "";

  if (!packId) {
    throw new Error("Pack is required.");
  }

  const email = emailRaw.trim();
  if (!email) {
    throw new Error("Recipient email is required.");
  }

  const pack = await prisma.pack.findFirst({
    where: { id: packId, userId: user.id },
  });

  if (!pack) {
    throw new Error("Pack not found.");
  }

  const role =
    roleRaw === "CONTRIBUTOR" ? "CONTRIBUTOR" : "VIEWER";

  const now = new Date();

  let expiresAt: Date | null = null;

  if (expiresInRaw.trim() !== "") {
    const days = Number.parseInt(expiresInRaw, 10);
    if (Number.isFinite(days) && days > 0) {
      expiresAt = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    }
  }

  const maxDownloads =
    maxDownloadsRaw.trim() === ""
      ? null
      : Number.parseInt(maxDownloadsRaw, 10) || null;

  const token = crypto.randomBytes(32).toString("hex");

  await prisma.packShare.create({
    data: {
      packId: pack.id,
      email,
      role,
      token,
      expiresAt,
      maxDownloads,
    },
  });

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      event: "PACK_SHARE_CREATED",
      packId: pack.id,
    },
  });
}

export async function revokePackShare(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const shareId = formData.get("shareId") as string | null;

  if (!shareId) {
    throw new Error("Share is required.");
  }

  const share = await prisma.packShare.findFirst({
    where: { id: shareId, pack: { userId: user.id } },
  });

  if (!share) {
    throw new Error("Share not found.");
  }

  if (!share.revokedAt) {
    const updated = await prisma.packShare.update({
      where: { id: share.id },
      data: {
        revokedAt: new Date(),
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: user.id,
        event: "PACK_SHARE_REVOKED",
        packId: updated.packId,
        shareId: updated.id,
      },
    });
  }
}

export async function addComment(formData: FormData) {
  const packId = formData.get("packId") as string | null;
  const requirementIdRaw = (formData.get("requirementId") as string | null) ?? "";
  const documentIdRaw = (formData.get("documentId") as string | null) ?? "";
  const shareTokenRaw = (formData.get("shareToken") as string | null) ?? "";
  const contentRaw = (formData.get("content") as string | null) ?? "";

  if (!packId) {
    throw new Error("Pack is required.");
  }

  const content = contentRaw.trim();
  if (!content) {
    throw new Error("Comment cannot be empty.");
  }

  const requirementId =
    requirementIdRaw.trim() === "" ? null : requirementIdRaw;
  const documentId =
    documentIdRaw.trim() === "" ? null : documentIdRaw;

  const now = new Date();

  let share: { id: string; email: string } | null = null;
  let authorEmail: string | null = null;

  if (shareTokenRaw.trim() !== "") {
    const shareRecord = await prisma.packShare.findFirst({
      where: { token: shareTokenRaw },
    });

    if (!shareRecord) {
      throw new Error("Invalid share link.");
    }

    if (shareRecord.revokedAt) {
      throw new Error("Share link has been revoked.");
    }

    if (shareRecord.expiresAt && shareRecord.expiresAt < now) {
      throw new Error("Share link has expired.");
    }

    if (shareRecord.packId !== packId) {
      throw new Error("Share link does not match pack.");
    }

    share = { id: shareRecord.id, email: shareRecord.email };
    authorEmail = shareRecord.email;
  } else {
    const user = await getOrCreateDemoUser();
    authorEmail = user.email;
  }

  const comment = await prisma.comment.create({
    data: {
      packId,
      requirementId,
      documentId,
      shareId: share?.id ?? null,
      authorEmail,
      content,
    },
  });

  if (share) {
    await prisma.shareActivity.create({
      data: {
        shareId: share.id,
        type: "COMMENT",
        context: comment.id,
      },
    });
  }
}

export async function deleteAccountAndVault() {
  const user = await getOrCreateDemoUser();

  const documents = await prisma.document.findMany({
    where: { userId: user.id },
    select: { id: true, storagePath: true },
  });

  const packs = await prisma.pack.findMany({
    where: { userId: user.id },
    select: { id: true },
  });

  const storage = getStorage();

  for (const doc of documents) {
    await storage.remove(doc.storagePath);
  }

  await prisma.$transaction(async (tx) => {
    const packIds = packs.map((p) => p.id);
    const documentIds = documents.map((d) => d.id);

    await tx.shareActivity.deleteMany({
      where: { share: { packId: { in: packIds } } },
    });
    await tx.comment.deleteMany({
      where: { packId: { in: packIds } },
    });
    await tx.packShare.deleteMany({
      where: { packId: { in: packIds } },
    });
    await tx.notificationLog.deleteMany({
      where: { userId: user.id },
    });
    await tx.auditLog.deleteMany({
      where: { userId: user.id },
    });
    await tx.packDocument.deleteMany({
      where: { packId: { in: packIds } },
    });
    await tx.packRequirement.deleteMany({
      where: { packId: { in: packIds } },
    });
    await tx.userTemplateRequirement.deleteMany({
      where: { template: { userId: user.id } },
    });
    await tx.userTemplate.deleteMany({
      where: { userId: user.id },
    });
    await tx.documentVersion.deleteMany({
      where: { documentId: { in: documentIds } },
    });
    await tx.pack.deleteMany({
      where: { id: { in: packIds } },
    });
    await tx.document.deleteMany({
      where: { id: { in: documentIds } },
    });
    await tx.user.delete({
      where: { id: user.id },
    });
  });
}
