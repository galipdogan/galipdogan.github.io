import type { Post as PrismaPost } from "@prisma/client";
import type { Post } from "../../../domain/entities/Post";
import type { IPostRepository, PostInput } from "../../../domain/repositories/IPostRepository";
import { PublishStatus, isPublishStatus } from "../../../domain/value-objects/PublishStatus";
import type { prisma as PrismaSingleton } from "../prisma";

type Db = typeof PrismaSingleton;

function toStatus(status: string) {
  return isPublishStatus(status) ? status : PublishStatus.Draft;
}

function toPost(row: PrismaPost): Post {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    content: row.content,
    coverUrl: row.coverUrl,
    tags: row.tags,
    status: toStatus(row.status),
    publishedAt: row.publishedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export class PrismaPostRepository implements IPostRepository {
  constructor(private readonly db: Db) {}

  async listPublished(): Promise<Post[]> {
    const rows = await this.db.post.findMany({
      where: { status: PublishStatus.Published },
      orderBy: { publishedAt: "desc" },
    });
    return rows.map(toPost);
  }

  async listAll(): Promise<Post[]> {
    const rows = await this.db.post.findMany({
      orderBy: { updatedAt: "desc" },
    });
    return rows.map(toPost);
  }

  async findBySlug(slug: string): Promise<Post | null> {
    const row = await this.db.post.findUnique({ where: { slug } });
    return row ? toPost(row) : null;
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
    };

    const row = input.id
      ? await this.db.post.update({ where: { id: input.id }, data })
      : await this.db.post.create({ data });

    return toPost(row);
  }

  async delete(id: string): Promise<void> {
    await this.db.post.delete({ where: { id } });
  }
}
