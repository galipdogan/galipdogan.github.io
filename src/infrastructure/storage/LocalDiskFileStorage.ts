import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type { IFileStorage, SaveImageInput, StoredFileResult } from "@/application/ports/IFileStorage";

export const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const MIME_TO_EXT = new Map<string, string>([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/avif", ".avif"],
]);

function hasValidMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;

  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mimeType === "image/avif") {
    return buffer.subarray(4, 12).toString("ascii").includes("ftyp");
  }
  return false;
}

export class LocalDiskFileStorage implements IFileStorage {
  private readonly uploadDir: string;
  private readonly publicBasePath: string;

  constructor(options?: { uploadDir?: string; publicBasePath?: string }) {
    this.uploadDir =
      options?.uploadDir ?? path.resolve(process.cwd(), "public", "uploads");
    this.publicBasePath = options?.publicBasePath ?? "/uploads";
  }

  async saveImage(input: SaveImageInput): Promise<StoredFileResult> {
    const ext = MIME_TO_EXT.get(input.mimeType);
    if (!ext) {
      throw new Error("Desteklenmeyen dosya türü. Yalnızca JPEG, PNG, WebP ve AVIF kabul edilir.");
    }

    if (input.buffer.byteLength === 0 || input.buffer.byteLength > MAX_UPLOAD_SIZE_BYTES) {
      throw new Error("Dosya boyutu 0 bayttan büyük ve en fazla 5 MB olmalıdır.");
    }

    if (!hasValidMagicBytes(input.buffer, input.mimeType)) {
      throw new Error("Dosya içeriği bildirilen görsel formatıyla eşleşmiyor.");
    }

    await fs.mkdir(this.uploadDir, { recursive: true });

    const fileName = `${crypto.randomUUID()}${ext}`;
    const targetPath = path.resolve(this.uploadDir, fileName);

    // Path traversal savunması: hedef yol uploadDir dışına taşmamalı
    const normalizedDir = this.uploadDir.endsWith(path.sep)
      ? this.uploadDir
      : `${this.uploadDir}${path.sep}`;
    if (!targetPath.startsWith(normalizedDir)) {
      throw new Error("Geçersiz hedef dosya yolu.");
    }

    await fs.writeFile(targetPath, input.buffer, { flag: "wx" });

    return {
      fileName,
      url: `${this.publicBasePath}/${fileName}`,
      mimeType: input.mimeType,
      sizeBytes: input.buffer.byteLength,
    };
  }

  async deleteByFileName(fileName: string): Promise<void> {
    const safeName = path.basename(fileName);
    if (!safeName || safeName !== fileName) return;

    const targetPath = path.resolve(this.uploadDir, safeName);
    const normalizedDir = this.uploadDir.endsWith(path.sep)
      ? this.uploadDir
      : `${this.uploadDir}${path.sep}`;
    if (!targetPath.startsWith(normalizedDir)) return;

    await fs.unlink(targetPath).catch(() => {});
  }
}