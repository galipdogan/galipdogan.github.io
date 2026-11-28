import type { Post } from "../entities/Post";

export type PostInput = Omit<Post, "id" | "createdAt" | "updatedAt"> & {
  id?: string;
};

export interface IPostRepository {
  listPublished(): Promise<Post[]>;
  listAll(): Promise<Post[]>;
  findBySlug(slug: string): Promise<Post | null>;
  save(input: PostInput): Promise<Post>;
  delete(id: string): Promise<void>;
}
