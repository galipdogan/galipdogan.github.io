import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import "../../portfolio-theme.css";
import { db } from "@/infrastructure/db/prisma";
import PortfolioHeader from "../../components/PortfolioHeader";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function toStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val.map((item) => (item == null ? "" : String(item).trim())).filter(Boolean);
}

async function getPublishedPostBySlug(slug: string) {
  let rawPosts: unknown[] = [];
  try {
    rawPosts = await db.orm.public.Post.all();
  } catch {
    return null;
  }

  const found = (rawPosts as Record<string, unknown>[]).find(
    (post) => post.slug === slug && post.status === "PUBLISHED" && !post.archivedAt
  );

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
    <div className="pf-page">
      <PortfolioHeader />

      <main className="pf-container pf-detail">
        <Link href="/#yazilar" className="pf-detail-back">
          ← Yazılara Dön
        </Link>

        <header className="pf-detail-header">
          <span className="pf-eyebrow">
            {post.publishedAt
              ? post.publishedAt.toLocaleDateString("tr-TR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Makale"}
          </span>
          <h1 className="pf-detail-title">{post.title}</h1>
          {post.excerpt && <p className="pf-detail-lead">{post.excerpt}</p>}

          {post.tags.length > 0 && (
            <div className="pf-tags" style={{ marginTop: "1rem" }}>
              {post.tags.map((tag) => (
                <span key={tag} className="pf-tag">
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
            className="pf-detail-cover"
          />
        )}

        <article className="pf-prose">
          <p>{post.content || post.excerpt}</p>
        </article>
      </main>

      <footer className="pf-container pf-footer">
        <span>© {new Date().getFullYear()} Galip Doğan</span>
        <Link href="/" className="pf-section-link">
          Anasayfa
        </Link>
      </footer>
    </div>
  );
}