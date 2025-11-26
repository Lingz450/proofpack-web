import { describe, it, expect } from "vitest";
import fs from "node:fs/promises";
import path from "node:path";
import { getStorage } from "@/lib/storage";

describe("LocalStorageDriver via getStorage", () => {
  it("saves, reads and removes a file", async () => {
    process.env.FILE_STORAGE_DRIVER = "local";

    const storage = getStorage();
    const { key } = await storage.save({
      body: Buffer.from("hello proofpack"),
      contentType: "text/plain",
    });

    const buffer = await storage.getBuffer(key);
    expect(buffer.toString()).toBe("hello proofpack");

    await storage.remove(key);

    await expect(
      fs.access(path.join(process.cwd(), key)),
    ).rejects.toBeTruthy();
  });
});

