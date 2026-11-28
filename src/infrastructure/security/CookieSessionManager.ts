import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import type { ISessionManager, SessionContext } from "../../application/ports/ISessionManager";
import type { IAuthRepository } from "../../domain/repositories/IAuthRepository";
import { env } from "../config/env";

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function cookieOptions(expires?: Date) {
  return {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax" as const,
    path: "/",
    ...(expires ? { expires } : { maxAge: 0 }),
  };
}

export class CookieSessionManager implements ISessionManager {
  constructor(private readonly auth: IAuthRepository) {}

  async create(userId: string): Promise<void> {
    const token = randomBytes(32).toString("base64url");
    const expiresAt = new Date(Date.now() + env.sessionTtlSeconds * 1000);
    await this.auth.createSession({
      userId,
      tokenHash: hashToken(token),
      expiresAt,
    });

    const jar = await cookies();
    jar.set(env.sessionCookieName, token, cookieOptions(expiresAt));
  }

  async read(): Promise<SessionContext | null> {
    const jar = await cookies();
    const token = jar.get(env.sessionCookieName)?.value;
    if (!token) return null;

    const tokenHash = hashToken(token);
    const session = await this.auth.findSessionByTokenHash(tokenHash);
    if (!session || session.expiresAt.getTime() <= Date.now()) {
      if (session) await this.auth.deleteSessionByTokenHash(tokenHash);
      return null;
    }

    return { userId: session.userId };
  }

  async destroy(): Promise<void> {
    const jar = await cookies();
    const token = jar.get(env.sessionCookieName)?.value;
    if (token) await this.auth.deleteSessionByTokenHash(hashToken(token));
    jar.set(env.sessionCookieName, "", cookieOptions());
  }
}
