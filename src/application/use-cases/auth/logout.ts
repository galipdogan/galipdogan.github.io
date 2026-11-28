import type { ISessionManager } from "../../ports/ISessionManager";

export async function logout(sessions: ISessionManager, rawToken: string | undefined): Promise<void> {
  await sessions.revokeSession(rawToken);
}
