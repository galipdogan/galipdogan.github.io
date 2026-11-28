import type { IAuthRepository } from "../../../domain/repositories/IAuthRepository";
import type { IPasswordHasher } from "../../ports/IPasswordHasher";
import type { ActiveSession, ISessionManager } from "../../ports/ISessionManager";

export type LoginDeps = {
  auth: IAuthRepository;
  hasher: IPasswordHasher;
  sessions: ISessionManager;
};

export async function login(deps: LoginDeps, input: { email: string; password: string }): Promise<ActiveSession | null> {
  const user = await deps.auth.findByEmail(input.email.trim());
  if (!user) {
    return null;
  }

  const valid = await deps.hasher.verify(input.password, user.passwordHash);
  if (!valid) {
    return null;
  }

  const { rawToken, expiresAt } = await deps.sessions.createSession(user.id);

  const activeSession: ActiveSession = {
    sessionId: rawToken,
    userId: user.id,
    email: user.email,
    expiresAt,
  };

  return activeSession;
}
