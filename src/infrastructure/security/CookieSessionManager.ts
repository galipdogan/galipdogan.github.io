import crypto from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/infrastructure/db/prisma";
import type { ISessionManager, SessionPrincipal } from "@/application/ports/ISessionManager";

export const SESSION_COOKIE_NAME = "portfolio_session";
const DEFAULT_TTL_HOURS = 24;

function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export class CookieSessionManager implements ISessionManager {
  async createSession(userId: string, ttlHours = DEFAULT_TTL_HOURS) {
    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = hashToken(rawToken);
    const expiresAt = new Date(Date.now() + ttlHours * 60 * 60 * 1000);

    await db.orm.public.Session.create({
      tokenHash,
      userId,
      expiresAt,
    });

    return { rawToken, expiresAt };
  }

  async verifySession(rawToken: string | undefined): Promise<SessionPrincipal | null> {
    if (!rawToken) return null;

    const tokenHash = hashToken(rawToken);
    const session = await db.orm.public.Session.where({ tokenHash }).first();
    if (!session) return null;

    const sessionRow = session as Record<string, unknown>;
    const sessionId = String(sessionRow.id);
    const sessionUserId = String(sessionRow.userId);
    const expiresAt = new Date(String(sessionRow.expiresAt));

    if (Number.isNaN(expiresAt.getTime()) || expiresAt.getTime() <= Date.now()) {
      await db.orm.public.Session.where({ id: sessionId }).delete().catch(() => {});
      return null;
    }

    const user = await db.orm.public.AdminUser.where({ id: sessionUserId }).first();
    if (!user) return null;

    const userRow = user as Record<string, unknown>;
    return {
      sessionId,
      userId: String(userRow.id),
      email: String(userRow.email),
      expiresAt,
    };
  }

  async revokeSession(rawToken: string | undefined): Promise<void> {
    if (!rawToken) return;
    const tokenHash = hashToken(rawToken);
    await db.orm.public.Session.where({ tokenHash }).delete().catch(() => {});
  }
}

export async function setSessionCookie(rawToken: string, expiresAt: Date): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getRawSessionCookie(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value;
}