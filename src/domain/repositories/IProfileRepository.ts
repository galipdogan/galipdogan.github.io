import type { Profile } from "../entities/Profile";

export type ProfileInput = Omit<Profile, "id" | "updatedAt"> & {
  id?: string;
};

export interface IProfileRepository {
  get(): Promise<Profile | null>;
  upsert(input: ProfileInput): Promise<Profile>;
}
