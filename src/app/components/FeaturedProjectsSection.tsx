import Link from "next/link";

export interface PublicProjectCard {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverUrl: string | null;
  repoUrl?: string | null;
  liveUrl?: string | null;
  techStack: string[];
}

interface FeaturedProjectsSectionProps {
  projects: PublicProjectCard[];
}

export default function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  return (
    <section id="projeler" className="border-b border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Öne Çıkan Projeler
          </h2>
          <span className="text-sm font-medium text-slate-500">
            {projects.length} proje
          </span>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
            Henüz yayınlanmış proje bulunmuyor.
          </div>
        ) : (
          <div className="grid gap-5">
            {projects.map((project) => {
              const href = project.slug
                ? `/projects/${encodeURIComponent(project.slug)}`
                : "/#projeler";

              return (
                <article
                  key={project.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300"
                >
                  {project.coverUrl && (
                    <Link href={href} className="block">
                      <img
                        src={project.coverUrl}
                        alt={project.title}
                        className="aspect-video max-h-72 w-full border-b border-slate-200 bg-slate-100 object-cover"
                      />
                    </Link>
                  )}

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900">
                      <Link
                        href={href}
                        className="hover:underline hover:underline-offset-4"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    {project.summary && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {project.summary}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-900">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:underline hover:underline-offset-4"
                          >
                            Kaynak Kod ↗
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:underline hover:underline-offset-4"
                          >
                            Canlı Önizleme ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
