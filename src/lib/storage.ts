import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

type SaveParams = {
  body: Buffer;
  contentType: string;
  extension?: string;
};

export type StorageDriver = {
  save(params: SaveParams): Promise<{ key: string }>;
  getBuffer(key: string): Promise<Buffer>;
  remove(key: string): Promise<void>;
};

class LocalStorageDriver implements StorageDriver {
  private rootDir: string;

  constructor(rootDir: string) {
    this.rootDir = rootDir;
  }

  async save({ body, extension }: SaveParams): Promise<{ key: string }> {
    const safeExtension = extension ?? "";
    const filename = `${Date.now()}-${crypto
      .randomBytes(8)
      .toString("hex")}${safeExtension}`;
    const relPath = path.join("uploads", filename);
    const absPath = path.join(this.rootDir, relPath);

    await fs.mkdir(path.dirname(absPath), { recursive: true });
    await fs.writeFile(absPath, body);

    return { key: relPath };
  }

  async getBuffer(key: string): Promise<Buffer> {
    const absPath = path.join(this.rootDir, key);
    return fs.readFile(absPath);
  }

  async remove(key: string): Promise<void> {
    const absPath = path.join(this.rootDir, key);
    try {
      await fs.unlink(absPath);
    } catch {
      // ignore
    }
  }
}

let driver: StorageDriver | null = null;

export function getStorage(): StorageDriver {
  if (driver) {
    return driver;
  }

  const driverName = process.env.FILE_STORAGE_DRIVER ?? "local";

  if (driverName === "local") {
    driver = new LocalStorageDriver(process.cwd());
    return driver;
  }

  // Placeholder for future S3/Supabase driver implementations.
  // For now, fall back to local storage so the app remains functional.
  driver = new LocalStorageDriver(process.cwd());
  return driver;
}

