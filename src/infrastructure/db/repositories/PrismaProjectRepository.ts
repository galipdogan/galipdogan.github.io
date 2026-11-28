import type { Project as PrismaProject } from "@prisma/client";
import type { Project } from "../../../domain/entities/Project";
import type { IProjectRepository, ProjectInput } from "../../../domain/repositories/IProjectRepository";
import { PublishStatus, isPublishStatus } from "../../../domain/value-objects/PublishStatus";
import type { prisma as PrismaSingleton } from "../prisma";

type Db = typeof PrismaSingleton;

function toStatus(status: string) {
  return isPublishStatus(status) ? status : PublishStatus.Draft;
}

function toProject(row: PrismaProject): Project {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    content: row.content,
    coverUrl: row.coverUrl,
    repoUrl: row.repoUrl,
    liveUrl: row.liveUrl,
    techStack: row.techStack,
    featured: row.featured,
    sortOrder: row.sortOrder,
    status: toStatus(row.status),
    publishedAt: row.publishedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export class PrismaProjectRepository implements IProjectRepository {
  constructor(private readonly db: Db) {}

  async listPublished(): Promise<Project[]> {
    const rows = await this.db.project.findMany({
      where: { status: PublishStatus.Published },
      orderBy: [{ sortOrder: "asc" }, { publishedAt: "desc" }],
    });
    return rows.map(toProject);
  }

  async listAll(): Promise<Project[]> {
    const rows = await this.db.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
    });
    return rows.map(toProject);
  }

  async findBySlug(slug: string): Promise<Project | null> {
    const row = await this.db.project.findUnique({ where: { slug } });
    return row ? toProject(row) : null;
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
    };

    const row = input.id
      ? await this.db.project.update({ where: { id: input.id }, data })
      : await this.db.project.create({ data });

    return toProject(row);
  }

  async delete(id: string): Promise<void> {
    await this.db.project.delete({ where: { id } });
  }
}
