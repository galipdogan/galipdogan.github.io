export interface SessionPrincipal {
  sessionId: string;
  userId: string;
  email: string;
  expiresAt: Date;
}

/** @deprecated Use SessionPrincipal instead */
export type ActiveSession = SessionPrincipal;

export interface ISessionManager {
  createSession(userId: string, ttlHours?: number): Promise<{
    rawToken: string;
    expiresAt: Date;
  }>;
  verifySession(rawToken: string | undefined): Promise<SessionPrincipal | null>;
  revokeSession(rawToken: string | undefined): Promise<void>;
}