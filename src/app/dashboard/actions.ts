"use server";

import { prisma } from "@/lib/prisma";
import type { DocumentCategory } from "@prisma/client";
import fs from "node:fs/promises";
import path from "node:path";

async function getOrCreateDemoUser() {
  const email = "demo@proofpack.local";

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Demo User",
    },
  });

  return user;
}

export async function uploadDocument(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const file = formData.get("file");
  const category = formData.get("category") as DocumentCategory | null;
  const title = (formData.get("title") as string | null) ?? "";
  const description = (formData.get("description") as string | null) ?? "";

  if (!file || !(file instanceof File)) {
    throw new Error("A document file is required.");
  }

  if (!category) {
    throw new Error("Please choose a document type.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const uploadsDir = path.join(process.cwd(), "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });

  const extension = path.extname(file.name);
  const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const filename = `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}-${safeName}`;

  const storagePath = path.join("uploads", filename);
  const absolutePath = path.join(process.cwd(), storagePath);

  await fs.writeFile(absolutePath, buffer);

  await prisma.document.create({
    data: {
      userId: user.id,
      title: title || file.name,
      description: description || null,
      category,
      originalFilename: file.name,
      storagePath,
      mimeType: file.type || "application/octet-stream",
      sizeBytes: buffer.byteLength,
    },
  });
}

export async function createPack(formData: FormData) {
  const user = await getOrCreateDemoUser();

  const name = (formData.get("name") as string | null)?.trim();
  const purpose = (formData.get("purpose") as string | null)?.trim();

  if (!name) {
    throw new Error("Pack name is required.");
  }

  await prisma.pack.create({
    data: {
      userId: user.id,
      name,
      purpose: purpose || null,
    },
  });
}

export async function getDashboardData() {
  const user = await getOrCreateDemoUser();

  const [documents, packs] = await Promise.all([
    prisma.document.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.pack.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return {
    user,
    documents,
    packs,
  };
}

