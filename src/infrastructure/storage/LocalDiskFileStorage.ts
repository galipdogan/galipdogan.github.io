import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { IFileStorage, SaveFileInput, StoredFile } from "../../application/ports/IFileStorage";
import { env } from "../config/env";

export class LocalDiskFileStorage implements IFileStorage {
  async save(input: SaveFileInput): Promise<StoredFile> {
    const ext = path.extname(input.fileName).toLowerCase().replace(/[^.a-z0-9]/g, "");
    const key = `${randomUUID()}${ext}`;
    const dir = path.resolve(env.uploadDir);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, key), input.data);
    return { key, url: `/uploads/${key}` };
  }

  async delete(key: string): Promise<void> {
    const safeName = path.basename(key);
    try {
      await unlink(path.join(path.resolve(env.uploadDir), safeName));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
}
