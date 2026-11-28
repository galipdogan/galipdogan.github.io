import type { db as PrismaDb } from "../prisma";
import type postgres from "@prisma/orm-postgres/runtime";
import { Post } from "../../../domain/entities/Post";
import type { IPostRepository, PostInput } from "../../../domain/repositories/IPostRepository";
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

function toPost(raw: Record<string, unknown>): Post {
  return Post.rehydrate({
    id: String(raw.id),
    title: String(raw.title),
    slug: String(raw.slug),
    excerpt: String(raw.excerpt),
    content: String(raw.content),
    coverUrl: raw.coverUrl ? String(raw.coverUrl) : null,
    tags: toStringArray(raw.tags),
    status: toStatus(raw.status),
    publishedAt: toDate(raw.publishedAt),
    archivedAt: toDate(raw.archivedAt),
    createdAt: toRequiredDate(raw.createdAt),
    updatedAt: toRequiredDate(raw.updatedAt),
  });
}

export class PrismaPostRepository implements IPostRepository {
  constructor(private readonly db: Db) {}

  async listPublished(): Promise<Post[]> {
    const rows = await this.db.orm.public.Post
      .where({ status: PublishStatus.Published, archivedAt: null })
      .all();
    return rows.map((row) => toPost(row as Record<string, unknown>));
  }

  async listAll(): Promise<Post[]> {
    const rows = await this.db.orm.public.Post.all();
    return rows.map((row) => toPost(row as Record<string, unknown>));
  }

  async findBySlug(slug: string): Promise<Post | null> {
    const row = await this.db.orm.public.Post.where({ slug }).first();
    return row ? toPost(row as Record<string, unknown>) : null;
  }

  async findById(id: string): Promise<Post | null> {
    const row = await this.db.orm.public.Post.where({ id }).first();
    return row ? toPost(row as Record<string, unknown>) : null;
  }

  async save(input: PostInput): Promise<Post> {
    const data = {
      title: input.title,
      slug: input.slug,
      excerpt: input.excerpt,
      content: input.content,
      coverUrl: input.coverUrl,
      tags: input.tags,
      status: input.status,
      publishedAt: input.publishedAt,
      archivedAt: input.archivedAt,
    };

    if (input.id) {
      await this.db.orm.public.Post.where({ id: input.id }).update(data);
      const updated = await this.findById(input.id);
      if (!updated) {
        throw new Error(`Güncellenen yazı bulunamadı: ${input.id}`);
      }
      return updated;
    }

    const created = await this.db.orm.public.Post.create(data);
    return toPost(created as Record<string, unknown>);
  }

  async delete(id: string): Promise<void> {
    await this.db.orm.public.Post.where({ id }).delete();
  }

  async archive(id: string): Promise<void> {
    await this.db.orm.public.Post.where({ id }).update({
      archivedAt: new Date(),
    });
  }

  async restore(id: string): Promise<void> {
    await this.db.orm.public.Post.where({ id }).update({
      archivedAt: null,
    });
  }
}