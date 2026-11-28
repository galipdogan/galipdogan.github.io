import type { PublishStatus } from "../value-objects/PublishStatus";

export type Project = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverUrl: string | null;
  repoUrl: string | null;
  liveUrl: string | null;
  techStack: string[];
  featured: boolean;
  sortOrder: number;
  status: PublishStatus;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  archivedAt: Date | null;
};
