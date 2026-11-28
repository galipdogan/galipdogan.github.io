import type { Profile as PrismaProfile } from "@prisma/client";
import type { Profile } from "../../../domain/entities/Profile";
import type { IProfileRepository, ProfileInput } from "../../../domain/repositories/IProfileRepository";
import type { prisma as PrismaSingleton } from "../prisma";

type Db = typeof PrismaSingleton;

function toProfile(row: PrismaProfile): Profile {
  return {
    id: row.id,
    fullName: row.fullName,
    headline: row.headline,
    bio: row.bio,
    avatarUrl: row.avatarUrl,
    location: row.location,
    updatedAt: row.updatedAt,
  };
}

export class PrismaProfileRepository implements IProfileRepository {
  constructor(private readonly db: Db) {}

  async get(): Promise<Profile | null> {
    const row = await this.db.profile.findFirst();
    return row ? toProfile(row) : null;
  }

  async upsert(input: ProfileInput): Promise<Profile> {
    const existing = input.id
      ? await this.db.profile.findUnique({ where: { id: input.id } })
      : await this.db.profile.findFirst();

    const data = {
      fullName: input.fullName,
      headline: input.headline,
      bio: input.bio,
      avatarUrl: input.avatarUrl,
      location: input.location,
    };

    const row = existing
      ? await this.db.profile.update({ where: { id: existing.id }, data })
      : await this.db.profile.create({ data });

    return toProfile(row);
  }
}
