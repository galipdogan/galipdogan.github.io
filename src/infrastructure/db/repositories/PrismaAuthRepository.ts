import type { AdminUser as PrismaAdminUser } from "@prisma/client";
import type { AdminUser } from "../../../domain/entities/AdminUser";
import type { IAuthRepository, CreateSessionInput, AuthSession } from "../../../domain/repositories/IAuthRepository";
import type { prisma as PrismaSingleton } from "../prisma";

type Db = typeof PrismaSingleton;

function toAdminUser(row: PrismaAdminUser): AdminUser {
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.passwordHash,
    name: row.name,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export class PrismaAuthRepository implements IAuthRepository {
  constructor(private readonly db: Db) {}

  async findByEmail(email: string): Promise<AdminUser | null> {
    const row = await this.db.adminUser.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
    });
    return row ? toAdminUser(row) : null;
  }

  async createSession(input: CreateSessionInput): Promise<void> {
    await this.db.session.create({
      data: {
        userId: input.userId,
        tokenHash: input.tokenHash,
        expiresAt: input.expiresAt,
      },
    });
  }

  async findSessionByTokenHash(tokenHash: string): Promise<AuthSession | null> {
    const row = await this.db.session.findUnique({ where: { tokenHash } });
    if (!row) return null;
    return { userId: row.userId, expiresAt: row.expiresAt };
  }

  async deleteSessionByTokenHash(tokenHash: string): Promise<void> {
    await this.db.session.deleteMany({ where: { tokenHash } });
  }
}
