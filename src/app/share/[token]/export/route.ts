import { prisma } from "@/lib/prisma";
import JSZip from "jszip";
import { getStorage } from "@/lib/storage";

export const dynamic = "force-dynamic";

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "pack";
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const now = new Date();
  const resolvedParams = await params;

  const share = await prisma.packShare.findFirst({
    where: { token: resolvedParams.token },
    include: {
      pack: {
        include: {
          requirements: {
            orderBy: { position: "asc" },
          },
          documents: {
            include: {
              document: true,
              requirement: true,
            },
            orderBy: { createdAt: "asc" },
          },
        },
      },
    },
  });

  if (
    !share ||
    share.revokedAt ||
    (share.expiresAt && share.expiresAt < now)
  ) {
    return new Response("Share link is not valid.", { status: 404 });
  }

  if (
    share.maxDownloads !== null &&
    share.maxDownloads !== undefined &&
    share.downloadCount >= share.maxDownloads
  ) {
    return new Response("Download limit reached for this link.", {
      status: 429,
    });
  }

  const pack = share.pack;

  await prisma.$transaction([
    prisma.packShare.update({
      where: { id: share.id },
      data: {
        downloadCount: { increment: 1 },
      },
    }),
    prisma.shareActivity.create({
      data: {
        shareId: share.id,
        type: "DOWNLOAD",
        context: null,
      },
    }),
  ]);

  const zip = new JSZip();
  const folderName = `${slugify(pack.name)}-${pack.id.slice(0, 8)}`;
  const baseFolder = zip.folder(folderName) ?? zip;

  const requirementMap = new Map(
    pack.requirements.map((req) => [req.id, req]),
  );

  const lines: string[] = [];

  lines.push("ProofPack – Shared Pack Export");
  lines.push("==============================");
  lines.push("");
  lines.push(`Pack: ${pack.name}`);
  if (pack.purpose) {
    lines.push(`Purpose: ${pack.purpose}`);
  }
  lines.push(`Pack ID: ${pack.id}`);
  lines.push(`Shared with: ${share.email}`);
  lines.push("");

  for (const requirement of pack.requirements) {
    const linked = pack.documents.filter(
      (link) => link.requirementId === requirement.id,
    );

    lines.push(`Requirement: ${requirement.label}`);
    lines.push(
      `  Type: ${requirement.category
        .toLowerCase()
        .replace(/_/g, " ")
        .replace(/^\w/, (c) => c.toUpperCase())}`,
    );
    lines.push(
      `  Required: ${requirement.requiredCount} file${
        requirement.requiredCount > 1 ? "s" : ""
      }${requirement.isOptional ? " (optional)" : ""}`,
    );

    if (linked.length === 0) {
      lines.push("  Documents: none");
    } else {
      lines.push("  Documents:");
      for (const link of linked) {
        lines.push(
          `    - ${link.document.title} (stored as ${link.document.storagePath})`,
        );
      }
    }

    lines.push("");
  }

  const storage = getStorage();

  for (const link of pack.documents) {
    const doc = link.document;
    const requirement = link.requirement ?? requirementMap.get(link.requirementId ?? "");

    const extensionMatch = doc.originalFilename?.match(/(\.[^.\s]+)$/);
    const extension = extensionMatch?.[1] ?? ".bin";
    const safeTitle =
      doc.title.replace(/[^a-zA-Z0-9.\-]+/g, "_").slice(0, 80) || "document";

    const requirementSlug = requirement
      ? slugify(requirement.label)
      : "unassigned";

    const fileName = `${requirementSlug}_${safeTitle}_${doc.id.slice(
      0,
      8,
    )}${extension}`;

    try {
      const fileBuffer = await storage.getBuffer(doc.storagePath);
      baseFolder.file(fileName, fileBuffer);
    } catch {
      lines.push(
        `WARNING: Could not read file for document ${doc.id} at ${doc.storagePath}.`,
      );
    }
  }

  baseFolder.file("index.txt", lines.join("\n"));

  const zipBuffer = await zip.generateAsync({ type: "uint8array" });

  await prisma.auditLog.create({
    data: {
      userId: null,
      event: "SHARE_EXPORT",
      packId: pack.id,
      shareId: share.id,
    },
  });

  return new Response(zipBuffer as unknown as BodyInit, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${folderName}.zip"`,
    },
  });
}
