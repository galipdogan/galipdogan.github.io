import crypto from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/infrastructure/db/prisma";
import { SESSION_COOKIE_NAME } from "@/infrastructure/security/CookieSessionManager";

function parseDate(value: unknown): Date {
  if (value instanceof Date) return value;
  if (typeof value === "string" || typeof value === "number") {
    return new Date(value);
  }
  return new Date(String(value));
}

export async function getCurrentAdminSession() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  const session = await db.orm.public.Session.where({ tokenHash }).first();
  if (!session) return null;

  const sessionRow = session as Record<string, unknown>;
  const sessionId = String(sessionRow.id);
  const sessionUserId = String(sessionRow.userId);
  const expiresAt = parseDate(sessionRow.expiresAt);

  if (Number.isNaN(expiresAt.getTime()) || expiresAt.getTime() <= Date.now()) {
    await db.orm.public.Session.where({ id: sessionId }).delete().catch(() => {});
    return null;
  }

  const user = await db.orm.public.AdminUser.where({ id: sessionUserId }).first();
  if (!user) return null;

  const userRow = user as Record<string, unknown>;

  return {
    sessionId,
    expiresAt,
    user: {
      id: String(userRow.id),
      email: String(userRow.email),
      name: String(userRow.name),
    },
  };
}