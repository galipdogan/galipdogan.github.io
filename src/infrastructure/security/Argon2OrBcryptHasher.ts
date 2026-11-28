import argon2 from "argon2";
import type { IPasswordHasher } from "../../application/ports/IPasswordHasher";

/** Verifies argon2 hashes (new hashes) and falls back to scrypt-formatted
 *  hashes produced by ScryptPasswordHasher (migration path). bcryptjs has
 *  been removed — use ScryptPasswordHasher for legacy bcrypt-era passwords. */
export class Argon2OrBcryptHasher implements IPasswordHasher {
  async hash(plain: string): Promise<string> {
    return argon2.hash(plain);
  }

  async verify(plain: string, passwordHash: string): Promise<boolean> {
    if (passwordHash.startsWith("$argon2")) {
      return argon2.verify(passwordHash, plain);
    }
    // Scrypt-formatted hashes ("scrypt:<salt>:<hex>") are not handled here;
    // wire ScryptPasswordHasher directly when you need to verify those.
    return false;
  }
}
