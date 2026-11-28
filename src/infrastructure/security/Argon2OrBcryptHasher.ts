import argon2 from "argon2";
import bcrypt from "bcryptjs";
import type { IPasswordHasher } from "../../application/ports/IPasswordHasher";

export class Argon2OrBcryptHasher implements IPasswordHasher {
  async hash(plain: string): Promise<string> {
    return argon2.hash(plain);
  }

  async verify(plain: string, passwordHash: string): Promise<boolean> {
    if (passwordHash.startsWith("$argon2")) {
      return argon2.verify(passwordHash, plain);
    }
    return bcrypt.compare(plain, passwordHash);
  }
}
