import type { db as PrismaDb } from "../prisma";
import type postgres from "@prisma/orm-postgres/runtime";
import type { Project } from "../../../domain/entities/Project";
import type { IProjectRepository, ProjectInput } from "../../../domain/repositories/IProjectRepository";
import { PublishStatus, isPublishStatus } from "../../../domain/value-objects/PublishStatus";

type Db = typeof PrismaDb;

function toStatus(status: unknown): PublishStatus {
  const value = String(status ?? "");
  return isPublishStatus(value) ? value : PublishStatus.Draft;
}

function toDate(value: unknown): Date | null {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return value;
  const parsed = new Date(String(value));
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function toRequiredDate(value: unknown): Date {
  return toDate(value) ?? new Date();
}

function toStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.map((item) => String(item)) : [];
}

function toProject(raw: Record<string, unknown>): Project {
  return {
    id: String(raw.id),
    title: String(raw.title),
    slug: String(raw.slug),
    summary: String(raw.summary),
    content: String(raw.content),
    coverUrl: raw.coverUrl ? String(raw.coverUrl) : null,
    repoUrl: raw.repoUrl ? String(raw.repoUrl) : null,
    liveUrl: raw.liveUrl ? String(raw.liveUrl) : null,
    techStack: toStringArray(raw.techStack),
    featured: Boolean(raw.featured),
    sortOrder: Number(raw.sortOrder ?? 0),
    status: toStatus(raw.status),
    publishedAt: toDate(raw.publishedAt),
    archivedAt: toDate(raw.archivedAt),
    createdAt: toRequiredDate(raw.createdAt),
    updatedAt: toRequiredDate(raw.updatedAt),
  } as Project;
}

export class PrismaProjectRepository implements IProjectRepository {
  constructor(private readonly db: Db) {}

  async listPublished(): Promise<Project[]> {
    const rows = await this.db.orm.public.Project
      .where({ status: PublishStatus.Published, archivedAt: null })
      .all();
    return rows.map((row) => toProject(row as Record<string, unknown>));
  }

  async listAll(): Promise<Project[]> {
    const rows = await this.db.orm.public.Project.all();
    return rows.map((row) => toProject(row as Record<string, unknown>));
  }

  async findBySlug(slug: string): Promise<Project | null> {
    const row = await this.db.orm.public.Project.where({ slug }).first();
    return row ? toProject(row as Record<string, unknown>) : null;
  }

  async findById(id: string): Promise<Project | null> {
    const row = await this.db.orm.public.Project.where({ id }).first();
    return row ? toProject(row as Record<string, unknown>) : null;
  }

  async save(input: ProjectInput): Promise<Project> {
    const data = {
      title: input.title,
      slug: input.slug,
      summary: input.summary,
      content: input.content,
      coverUrl: input.coverUrl,
      repoUrl: input.repoUrl,
      liveUrl: input.liveUrl,
      techStack: input.techStack,
      featured: input.featured,
      sortOrder: input.sortOrder,
      status: input.status,
      publishedAt: input.publishedAt,
      archivedAt: input.archivedAt ?? null,
    };

    if (input.id) {
      await this.db.orm.public.Project.where({ id: input.id }).update(data);
      const updated = await this.findById(input.id);
      if (!updated) {
        throw new Error(`Güncellenen proje bulunamadı: ${input.id}`);
      }
      return updated;
    }

    const created = await this.db.orm.public.Project.create(data);
    return toProject(created as Record<string, unknown>);
  }

  async delete(id: string): Promise<void> {
    await this.db.orm.public.Project.where({ id }).delete();
  }

  async archive(id: string): Promise<void> {
    await this.db.orm.public.Project.where({ id }).update({
      archivedAt: new Date(),
    });
  }

  async restore(id: string): Promise<void> {
    await this.db.orm.public.Project.where({ id }).update({
      archivedAt: null,
    });
  }
}