import type { IFileStorage, SaveFileInput, StoredFile } from "../../ports/IFileStorage";
import type { ISessionManager } from "../../ports/ISessionManager";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"]);
const MAX_BYTES = 5 * 1024 * 1024;

export type UploadMediaDeps = {
  sessions: ISessionManager;
  storage: IFileStorage;
};

export type UploadMediaResult =
  | { ok: true; file: StoredFile }
  | { ok: false; reason: "unauthorized" | "invalid" };

export async function uploadMedia(deps: UploadMediaDeps, file: SaveFileInput): Promise<UploadMediaResult> {
  const session = await deps.sessions.read();
  if (!session) return { ok: false, reason: "unauthorized" };

  if (!ALLOWED_TYPES.has(file.contentType) || file.data.byteLength === 0 || file.data.byteLength > MAX_BYTES) {
    return { ok: false, reason: "invalid" };
  }

  return { ok: true, file: await deps.storage.save(file) };
}
