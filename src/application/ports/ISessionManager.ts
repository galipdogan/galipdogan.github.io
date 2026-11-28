export interface ActiveSession {
  sessionId: string;
  userId: string;
  email: string;
  expiresAt: Date;
}

export interface ISessionManager {
  createSession(userId: string, ttlHours?: number): Promise<{ rawToken: string; expiresAt: Date }>;
  verifySession(rawToken: string | undefined): Promise<ActiveSession | null>;
  revokeSession(rawToken: string | undefined): Promise<void>;
}