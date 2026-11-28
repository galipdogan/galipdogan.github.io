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

async function getPublishedProjectBySlug(slug: string) {
  let rawProjects: unknown[] = [];
  try {
    rawProjects = await db.orm.public.Project.all();
  } catch {
    return null;
  }

  const found = (rawProjects as Record<string, unknown>[]).find(
    (p) => p.slug === slug && p.status === "PUBLISHED" && !p.archivedAt
  );

  if (!found) return null;

  return {
    id: String(found.id),
    title: String(found.title ?? ""),
    slug: String(found.slug ?? ""),
    summary: String(found.summary ?? ""),
    content: String(found.content ?? ""),
    coverUrl: found.coverUrl ? String(found.coverUrl) : null,
    repoUrl: found.repoUrl ? String(found.repoUrl) : null,
    liveUrl: found.liveUrl ? String(found.liveUrl) : null,
    techStack: toStringArray(found.techStack),
    publishedAt: found.publishedAt ? new Date(String(found.publishedAt)) : null,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) {
    return { title: "Proje Bulunamadı" };
  }
  return {
    title: `${project.title} | Galip Doğan`,
    description: project.summary || project.title,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pf-page">
      <PortfolioHeader />

      <main className="pf-container pf-detail">
        <Link href="/#projeler" className="pf-detail-back">
          ← Projelere Dön
        </Link>

        <header className="pf-detail-header">
          <span className="pf-eyebrow">
            {project.publishedAt
              ? project.publishedAt.toLocaleDateString("tr-TR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Proje"}
          </span>
          <h1 className="pf-detail-title">{project.title}</h1>
          {project.summary && <p className="pf-detail-lead">{project.summary}</p>}

          {project.techStack.length > 0 && (
            <div className="pf-tags" style={{ marginTop: "1rem" }}>
              {project.techStack.map((tech) => (
                <span key={tech} className="pf-tag">
                  {tech}
                </span>
              ))}
            </div>
          )}

          {(project.liveUrl || project.repoUrl) && (
            <div className="pf-hero-actions" style={{ marginTop: "1.25rem" }}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-btn pf-btn--primary"
                >
                  Canlı Önizleme →
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-btn"
                >
                  Kaynak Kod →
                </a>
              )}
            </div>
          )}
        </header>

        {project.coverUrl && (
          <img
            src={project.coverUrl}
            alt={project.title}
            className="pf-detail-cover"
          />
        )}

        <article className="pf-prose">
          <p>{project.content || project.summary}</p>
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