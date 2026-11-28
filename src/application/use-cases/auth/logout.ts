import type { ISessionManager } from "../../ports/ISessionManager";

export async function logout(sessions: ISessionManager): Promise<void> {
  await sessions.destroy();
}
