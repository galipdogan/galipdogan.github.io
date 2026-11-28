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

async function getPublishedProjectBySlug(rawSlug: string) {
  const decodedSlug = decodeSlugSafe(rawSlug);
  const candidates = new Set([rawSlug, decodedSlug]);

  let rawProjects: unknown[] = [];
  try {
    rawProjects = await db.orm.public.Project.all();
  } catch {
    return null;
  }

  const found = (rawProjects as Record<string, unknown>[]).find((p) => {
    const projectSlug = String(p.slug ?? "");
    const decodedProjectSlug = decodeSlugSafe(projectSlug);
    const matchesSlug =
      candidates.has(projectSlug) || candidates.has(decodedProjectSlug);
    return matchesSlug && p.status === "PUBLISHED" && !p.archivedAt;
  });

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
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <PortfolioHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
        <Link
          href="/#projeler"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          ← Projelere Dön
        </Link>

        <header className="mt-6 border-b border-slate-200 pb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {project.publishedAt
              ? project.publishedAt.toLocaleDateString("tr-TR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Proje"}
          </span>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {project.title}
          </h1>

          {project.summary && (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {project.summary}
            </p>
          )}

          {project.techStack.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Canlı Önizleme →
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900 hover:bg-slate-50"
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
            className="mt-8 aspect-video max-h-96 w-full rounded-xl border border-slate-200 bg-slate-100 object-cover"
          />
        )}

        <article className="mt-8 max-w-none space-y-4 text-base leading-relaxed text-slate-700">
          <RichContentBody htmlOrText={project.content || project.summary} />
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
