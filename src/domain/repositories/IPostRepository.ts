import type { Post, PostProps } from "../entities/Post";

export type PostInput = Omit<PostProps, "id" | "createdAt" | "updatedAt"> & {
  id?: string;
};

export interface IPostRepository {
    listPublished(): Promise<Post[]>;
    listAll(): Promise<Post[]>;
    findBySlug(slug: string): Promise<Post | null>;
    save(input: PostInput): Promise<Post>;
    delete(id: string): Promise<void>;  
    archive(id: string): Promise<void>;
    restore(id: string): Promise<void>;
    findById(id: string): Promise<Post | null>;
    
}
