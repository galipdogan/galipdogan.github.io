import { prisma } from "./db/prisma";
import { PrismaAuthRepository } from "./db/repositories/PrismaAuthRepository";
import { Argon2OrBcryptHasher } from "./security/Argon2OrBcryptHasher";
import { CookieSessionManager } from "./security/CookieSessionManager";
import { LocalDiskFileStorage } from "./storage/LocalDiskFileStorage";

export function createServices() {
  const auth = new PrismaAuthRepository(prisma);
  return {
    auth,
    hasher: new Argon2OrBcryptHasher(),
    sessions: new CookieSessionManager(auth),
    storage: new LocalDiskFileStorage(),
  };
}
