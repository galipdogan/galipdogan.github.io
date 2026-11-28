import { db } from "./db/prisma";
import { PrismaAuthRepository } from "./db/repositories/PrismaAuthRepository";
import { ScryptPasswordHasher } from "./security/ScryptPasswordHasher";
import { CookieSessionManager } from "./security/CookieSessionManager";
import { LocalDiskFileStorage } from "./storage/LocalDiskFileStorage";

export function createServices() {
  const auth = new PrismaAuthRepository(db);
  return {
    auth,
    hasher: new ScryptPasswordHasher(),
    sessions: new CookieSessionManager(),
    storage: new LocalDiskFileStorage(),
  };
}