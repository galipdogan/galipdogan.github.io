import type { AdminUser } from "../entities/AdminUser";

export type AuthSession = {
  userId: string;
  expiresAt: Date;
};

export type CreateSessionInput = {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
};

export interface IAuthRepository {
  findByEmail(email: string): Promise<AdminUser | null>;
  createSession(input: CreateSessionInput): Promise<void>;
  findSessionByTokenHash(tokenHash: string): Promise<AuthSession | null>;
  deleteSessionByTokenHash(tokenHash: string): Promise<void>;
}
