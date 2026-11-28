import Link from "next/link";

export interface PublicProjectCard {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverUrl: string | null;
  techStack: string[];
  repoUrl: string | null;
  liveUrl: string | null;
}

interface FeaturedProjectsSectionProps {
  projects: PublicProjectCard[];
}

export default function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  return (
    <section id="projeler" className="pf-section">
      <div className="pf-container">
        <div className="pf-section-header">
          <h2 className="pf-section-title">Öne Çıkan Projeler</h2>
          <span className="pf-section-link">{projects.length} yayın</span>
        </div>

        {projects.length === 0 ? (
          <div className="pf-empty">Henüz yayınlanmış proje bulunmuyor.</div>
        ) : (
          <div className="pf-grid">
            {projects.map((project) => (
              <article key={project.id} className="pf-card">
                {project.coverUrl && (
                  <img
                    src={project.coverUrl}
                    alt={project.title}
                    className="pf-card-media"
                  />
                )}

                <div className="pf-card-body">
                  <h3 className="pf-card-title">
                    <Link
                      href={`/projects/${project.slug}`}
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      {project.title}
                    </Link>
                  </h3>
                  {project.summary && (
                    <p className="pf-card-desc">{project.summary}</p>
                  )}

                  {project.techStack.length > 0 && (
                    <div className="pf-tags">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="pf-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {(project.liveUrl || project.repoUrl) && (
                    <div
                      className="pf-hero-actions"
                      style={{ marginTop: "0.75rem" }}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pf-section-link"
                        >
                          Canlı Önizleme →
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pf-section-link"
                        >
                          Kaynak Kod →
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
