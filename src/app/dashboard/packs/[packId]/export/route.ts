import { prisma } from "@/lib/prisma";
import { getOrCreateDemoUser } from "../../../actions";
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
  { params }: { params: Promise<{ packId: string }> },
) {
  const user = await getOrCreateDemoUser();
  const now = new Date();
  const resolvedParams = await params;

  const pack = await prisma.pack.findFirst({
    where: { id: resolvedParams.packId, userId: user.id },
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
  });

  if (!pack) {
    return new Response("Pack not found", { status: 404 });
  }

  const exportCount = await prisma.shareActivity.count({
    where: {
      type: "DOWNLOAD",
      createdAt: {
        gte: new Date(now.getTime() - 10 * 60 * 1000),
      },
    },
  });

  if (exportCount >= 10) {
    return new Response(
      "Too many exports in a short period. Please wait and try again.",
      { status: 429 },
    );
  }

  const zip = new JSZip();
  const folderName = `${slugify(pack.name)}-${pack.id.slice(0, 8)}`;
  const baseFolder = zip.folder(folderName) ?? zip;

  const requirementMap = new Map(
    pack.requirements.map((req) => [req.id, req]),
  );

  const lines: string[] = [];

  lines.push("ProofPack – Pack Export");
  lines.push("========================");
  lines.push("");
  lines.push(`Pack: ${pack.name}`);
  if (pack.purpose) {
    lines.push(`Purpose: ${pack.purpose}`);
  }
  lines.push(`Pack ID: ${pack.id}`);
  lines.push("");

  let totalRequiredUnits = 0;
  let completedUnits = 0;

  for (const requirement of pack.requirements) {
    const requiredCount = requirement.requiredCount || 1;
    const linked = pack.documents.filter(
      (link) => link.requirementId === requirement.id,
    );

    const attachedCount = linked.length;
    const missingCount = Math.max(requiredCount - attachedCount, 0);

    if (!requirement.isOptional) {
      totalRequiredUnits += requiredCount;
      completedUnits += Math.min(attachedCount, requiredCount);
    }

    lines.push(`Requirement: ${requirement.label}`);
    lines.push(
      `  Type: ${requirement.category
        .toLowerCase()
        .replace(/_/g, " ")
        .replace(/^\w/, (c) => c.toUpperCase())}`,
    );
    lines.push(
      `  Required: ${requiredCount} file${requiredCount > 1 ? "s" : ""}${
        requirement.isOptional ? " (optional)" : ""
      }`,
    );
    lines.push(
      `  Attached: ${attachedCount}${
        !requirement.isOptional && missingCount > 0
          ? ` (${missingCount} missing)`
          : ""
      }`,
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

  const readiness =
    totalRequiredUnits === 0
      ? 0
      : Math.round((completedUnits / totalRequiredUnits) * 100);

  lines.push(`Overall readiness: ${readiness}%`);
  lines.push("");
  lines.push("Files in this archive are named for clarity.");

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
      userId: user.id,
      event: "PACK_EXPORT",
      packId: pack.id,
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
