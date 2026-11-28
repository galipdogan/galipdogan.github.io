import Link from "next/link";

export interface PublicPostRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverUrl: string | null;
  tags: string[];
  publishedAt: string | null;
}

interface LatestPostsSectionProps {
  posts: PublicPostRow[];
}

export default function LatestPostsSection({ posts }: LatestPostsSectionProps) {
  return (
    <section id="yazilar" className="pf-section">
      <div className="pf-container">
        <div className="pf-section-header">
          <h2 className="pf-section-title">Son Yazılar</h2>
          <span className="pf-section-link">{posts.length} yazı</span>
        </div>

        {posts.length === 0 ? (
          <div className="pf-empty">Henüz yayınlanmış yazı bulunmuyor.</div>
        ) : (
          <div className="pf-post-list">
            {posts.map((post) => {
              const targetHref = post.slug
                ? `/posts/${encodeURIComponent(post.slug)}`
                : "/#yazilar";

              return (
                <article key={post.id} className="pf-post-row">
                  <div className="pf-post-main">
                    {post.coverUrl && (
                      <Link href={targetHref} className="pf-post-thumb-link">
                        <img
                          src={post.coverUrl}
                          alt={post.title}
                          className="pf-post-thumb"
                        />
                      </Link>
                    )}

                    <div>
                      <h3 className="pf-card-title">
                        <Link href={targetHref} className="pf-post-link">
                          {post.title}
                        </Link>
                      </h3>

                      {post.excerpt && (
                        <p className="pf-card-desc" style={{ marginTop: "0.35rem" }}>
                          {post.excerpt}
                        </p>
                      )}

                      {post.tags.length > 0 && (
                        <div className="pf-tags" style={{ marginTop: "0.65rem" }}>
                          {post.tags.map((tag) => (
                            <span key={tag} className="pf-tag">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <time className="pf-post-meta">
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString("tr-TR", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : "Yeni"}
                  </time>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}