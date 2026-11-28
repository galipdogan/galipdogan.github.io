import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/infrastructure/db/prisma";
import PortfolioHeader from "../../components/PortfolioHeader";
import RichContentBody from "../../components/RichContentBody";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function toStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (item == null ? "" : String(item).trim()))
    .filter(Boolean);
}

function decodeSlugSafe(rawSlug: string): string {
  try {
    return decodeURIComponent(rawSlug);
  } catch {
    return rawSlug;
  }
}

async function getPublishedPostBySlug(rawSlug: string) {
  const decodedSlug = decodeSlugSafe(rawSlug);
  const candidates = new Set([rawSlug, decodedSlug]);

  let rawPosts: unknown[] = [];
  try {
    rawPosts = await db.orm.public.Post.all();
  } catch {
    return null;
  }

  const found = (rawPosts as Record<string, unknown>[]).find((post) => {
    const postSlug = String(post.slug ?? "");
    const decodedPostSlug = decodeSlugSafe(postSlug);
    const matchesSlug =
      candidates.has(postSlug) || candidates.has(decodedPostSlug);
    return (
      matchesSlug &&
      post.status === "PUBLISHED" &&
      !post.archivedAt
    );
  });

  if (!found) return null;

  return {
    id: String(found.id),
    title: String(found.title ?? ""),
    slug: String(found.slug ?? ""),
    excerpt: String(found.excerpt ?? ""),
    content: String(found.content ?? ""),
    coverUrl: found.coverUrl ? String(found.coverUrl) : null,
    tags: toStringArray(found.tags),
    publishedAt: found.publishedAt ? new Date(String(found.publishedAt)) : null,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) {
    return { title: "Yazı Bulunamadı" };
  }
  return {
    title: `${post.title} | Galip Doğan`,
    description: post.excerpt || post.title,
  };
}

export default async function PostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <PortfolioHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
        <Link
          href="/#yazilar"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          ← Yazılara Dön
        </Link>

        <header className="mt-6 border-b border-slate-200 pb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {post.publishedAt
              ? post.publishedAt.toLocaleDateString("tr-TR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Makale"}
          </span>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {post.excerpt}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {post.coverUrl && (
          <img
            src={post.coverUrl}
            alt={post.title}
            className="mt-8 aspect-video max-h-96 w-full rounded-xl border border-slate-200 bg-slate-100 object-cover"
          />
        )}

        <article className="mt-8 max-w-none space-y-4 text-base leading-relaxed text-slate-700">
          <RichContentBody htmlOrText={post.content || post.excerpt} />
        </article>
      </main>

      <footer className="mx-auto flex w-full max-w-4xl flex-col justify-between gap-2 border-t border-slate-200 px-6 py-7 text-xs text-slate-500 sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Galip Doğan</span>
        <Link href="/" className="font-medium text-slate-600 hover:text-slate-900">
          Anasayfa
        </Link>
      </footer>
    </div>
  );
}
