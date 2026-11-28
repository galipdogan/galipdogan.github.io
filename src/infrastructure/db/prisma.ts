import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "../../prisma/contract.d";
import contractJson from "../../prisma/contract.json" with { type: "json" };

declare global {
  // eslint-disable-next-line no-var
  var __prismaDb: ReturnType<typeof postgres<Contract>> | undefined;
}

function createDbClient(): ReturnType<typeof postgres<Contract>> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL ortam değişkeni tanımlı değil.");
  }

  const contract = contractFromJson<Contract>(contractJson);
  return postgres({ contract, url });
}

export const db = globalThis.__prismaDb ?? createDbClient();

/** @deprecated import `db` instead */
export const prisma = db;

if (process.env.NODE_ENV !== "production") {
  globalThis.__prismaDb = db;
}
