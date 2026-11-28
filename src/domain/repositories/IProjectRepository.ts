import type { Project } from "../entities/Project";

export type ProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt" | "archivedAt"> & {
  id?: string;
  archivedAt?: Date | null;
};

export interface IProjectRepository {
  listPublished(): Promise<Project[]>;
  listAll(): Promise<Project[]>;
  findBySlug(slug: string): Promise<Project | null>;
  findById(id: string): Promise<Project | null>;
  save(input: ProjectInput): Promise<Project>;
  delete(id: string): Promise<void>;
  archive?(id: string): Promise<void>;
  restore?(id: string): Promise<void>;
}
