export type PublishStatus = "DRAFT" | "PUBLISHED";

export interface PostProps {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverUrl: string | null;
  tags: string[];
  status: PublishStatus;
  publishedAt: Date | null;
  archivedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Post {
  private constructor(private props: PostProps) {}

  static create(input: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverUrl?: string | null;
    tags?: string[];
    status?: PublishStatus;
    now?: Date;
  }): Post {
    const now = input.now ?? new Date();
    const status = input.status ?? "DRAFT";

    if (!input.title.trim()) {
      throw new Error("Yazı başlığı boş olamaz.");
    }

    return new Post({
      id: input.id,
      title: input.title.trim(),
      slug: input.slug.trim(),
      excerpt: input.excerpt.trim(),
      content: input.content,
      coverUrl: input.coverUrl ?? null,
      tags: input.tags ?? [],
      status,
      publishedAt: status === "PUBLISHED" ? now : null,
      archivedAt: null,
      createdAt: now,
      updatedAt: now,
    });
  }

  static rehydrate(props: PostProps): Post {
    return new Post({ ...props });
  }

  publish(now: Date = new Date()): void {
    this.props.status = "PUBLISHED";
    // Kural: publishedAt ilk yayında sabitlenir, sonraki yayınlarda değişmez
    if (!this.props.publishedAt) {
      this.props.publishedAt = now;
    }
    this.props.archivedAt = null;
    this.props.updatedAt = now;
  }

  unpublish(now: Date = new Date()): void {
    this.props.status = "DRAFT";
    this.props.updatedAt = now;
  }

  archive(now: Date = new Date()): void {
    if (!this.props.archivedAt) {
      this.props.archivedAt = now;
    }
    this.props.updatedAt = now;
  }

  restore(now: Date = new Date()): void {
    this.props.archivedAt = null;
    this.props.updatedAt = now;
  }

  get id() { return this.props.id; }
  get slug() { return this.props.slug; }
  get status() { return this.props.status; }
  get publishedAt() { return this.props.publishedAt; }
  get archivedAt() { return this.props.archivedAt; }
  get isArchived() { return this.props.archivedAt !== null; }

  toProps(): PostProps {
    return { ...this.props, tags: [...this.props.tags] };
  }
}