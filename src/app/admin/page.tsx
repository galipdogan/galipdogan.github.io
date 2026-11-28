import { redirect } from "next/navigation";
import { getCurrentAdminSession } from "@/lib/adminSession";
import { db } from "@/infrastructure/db/prisma";
import AdminDashboardClient, {
  type AdminProjectItem,
  type AdminPostItem,
} from "./AdminDashboardClient";

export const dynamic = "force-dynamic";

function toIsoOrNull(val: unknown): string | null {
  if (!val) return null;
  const d = val instanceof Date ? val : new Date(String(val));
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

export default async function AdminPage() {
  const current = await getCurrentAdminSession();
  if (!current) {
    redirect("/admin/login");
  }

  let rawProjects: unknown[] = [];
  let rawPosts: unknown[] = [];

  try {
    rawProjects = await db.orm.public.Project.all();
  } catch {
    rawProjects = [];
  }

  try {
    rawPosts = await db.orm.public.Post.all();
  } catch {
    rawPosts = [];
  }

  const projects: AdminProjectItem[] = (rawProjects as Record<string, unknown>[]).map((p) => ({
    id: String(p.id),
    title: String(p.title ?? ""),
    slug: String(p.slug ?? ""),
    summaryOrExcerpt: String(p.summary ?? ""),
    content: String(p.content ?? ""),
    metaList: Array.isArray(p.techStack)
      ? p.techStack.map((t) => String(t)).filter(Boolean).join(", ")
      : "",
    coverUrl: p.coverUrl ? String(p.coverUrl) : null,
    status: String(p.status ?? "DRAFT"),
    publishedAt: toIsoOrNull(p.publishedAt),
    archivedAt: toIsoOrNull(p.archivedAt),
  }));

  const posts: AdminPostItem[] = (rawPosts as Record<string, unknown>[]).map((post) => ({
    id: String(post.id),
    title: String(post.title ?? ""),
    slug: String(post.slug ?? ""),
    summaryOrExcerpt: String(post.excerpt ?? ""),
    content: String(post.content ?? ""),
    metaList: Array.isArray(post.tags)
      ? post.tags.map((t) => String(t)).filter(Boolean).join(", ")
      : "",
    coverUrl: post.coverUrl ? String(post.coverUrl) : null,
    status: String(post.status ?? "DRAFT"),
    publishedAt: toIsoOrNull(post.publishedAt),
    archivedAt: toIsoOrNull(post.archivedAt),
  }));

  return (
    <AdminDashboardClient
      adminName={current.user.name}
      adminEmail={current.user.email}
      expiresAtIso={current.expiresAt.toISOString()}
      initialProjects={projects}
      initialPosts={posts}
    />
  );
}