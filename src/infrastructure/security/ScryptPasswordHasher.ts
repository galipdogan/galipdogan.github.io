import crypto from "node:crypto";
import type { IPasswordHasher } from "@/application/ports/IPasswordHasher";

const KEY_LEN = 64;

export class ScryptPasswordHasher implements IPasswordHasher {
  async hash(plainPassword: string): Promise<string> {
    if (!plainPassword || plainPassword.length < 8) {
      throw new Error("Şifre en az 8 karakter olmalıdır.");
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const derivedKey = crypto.scryptSync(plainPassword, salt, KEY_LEN).toString("hex");
    return `scrypt:${salt}:${derivedKey}`;
  }

  async verify(plainPassword: string, storedHash: string): Promise<boolean> {
    const parts = storedHash.split(":");
    if (parts.length !== 3 || parts[0] !== "scrypt") {
      return false;
    }

    const [, salt, expectedHex] = parts;
    const expectedBuf = Buffer.from(expectedHex, "hex");
    const actualBuf = crypto.scryptSync(plainPassword, salt, KEY_LEN);

    if (expectedBuf.length !== actualBuf.length) {
      return false;
    }

    return crypto.timingSafeEqual(expectedBuf, actualBuf);
  }
}