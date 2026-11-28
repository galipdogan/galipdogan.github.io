import type { Project } from "../entities/Project";

export type ProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt"> & {
  id?: string;
};

export interface IProjectRepository {
  listPublished(): Promise<Project[]>;
  listAll(): Promise<Project[]>;
  findBySlug(slug: string): Promise<Project | null>;
  save(input: ProjectInput): Promise<Project>;
  delete(id: string): Promise<void>;
}
