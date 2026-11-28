import type { IFileStorage, SaveImageInput, StoredFileResult } from "../../ports/IFileStorage";
import type { ISessionManager } from "../../ports/ISessionManager";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);
const MAX_BYTES = 5 * 1024 * 1024;

export type UploadMediaDeps = {
  sessions: ISessionManager;
  storage: IFileStorage;
};

export type UploadMediaResult =
  | { ok: true; file: StoredFileResult }
  | { ok: false; reason: "unauthorized" | "invalid" };

export async function uploadMedia(
  deps: UploadMediaDeps,
  rawToken: string | undefined,
  file: SaveImageInput & { size: number },
): Promise<UploadMediaResult> {
  const session = await deps.sessions.verifySession(rawToken);
  if (!session) return { ok: false, reason: "unauthorized" };

  if (!ALLOWED_TYPES.has(file.mimeType) || file.size === 0 || file.size > MAX_BYTES) {
    return { ok: false, reason: "invalid" };
  }

  return { ok: true, file: await deps.storage.saveImage(file) };
}
