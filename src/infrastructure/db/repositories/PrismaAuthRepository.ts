import type { db } from "../prisma";
import type postgres from "@prisma/orm-postgres/runtime";
import type { AdminUser } from "../../../domain/entities/AdminUser";
import type {
  IAuthRepository,
  CreateSessionInput,
  AuthSession,
} from "../../../domain/repositories/IAuthRepository";

type Db = typeof db;

function toAdminUser(row: Record<string, unknown>): AdminUser {
  return {
    id: String(row.id),
    email: String(row.email),
    passwordHash: String(row.passwordHash),
    name: String(row.name),
    createdAt: new Date(String(row.createdAt)),
    updatedAt: new Date(String(row.updatedAt)),
  };
}

export class PrismaAuthRepository implements IAuthRepository {
  constructor(private readonly db: Db) {}

  async findByEmail(email: string): Promise<AdminUser | null> {
    const normalized = email.trim().toLowerCase();
    const row = await this.db.orm.public.AdminUser.where({ email: normalized }).first();
    return row ? toAdminUser(row as Record<string, unknown>) : null;
  }

  async createSession(input: CreateSessionInput): Promise<void> {
    await this.db.orm.public.Session.create({
      userId: input.userId,
      tokenHash: input.tokenHash,
      expiresAt: input.expiresAt,
    });
  }

  async findSessionByTokenHash(tokenHash: string): Promise<AuthSession | null> {
    const row = await this.db.orm.public.Session.where({ tokenHash }).first();
    if (!row) return null;

    const r = row as Record<string, unknown>;
    return {
      userId: String(r.userId),
      expiresAt: new Date(String(r.expiresAt)),
    };
  }

  async deleteSessionByTokenHash(tokenHash: string): Promise<void> {
    await this.db.orm.public.Session.where({ tokenHash }).delete().catch(() => {});
  }
}