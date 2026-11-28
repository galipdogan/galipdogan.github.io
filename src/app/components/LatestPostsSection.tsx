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
    <section id="yazilar" className="border-b border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Son Yazılar
          </h2>
          <span className="text-sm font-medium text-slate-500">
            {posts.length} yazı
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
            Henüz yayınlanmış yazı bulunmuyor.
          </div>
        ) : (
          <div className="grid gap-4">
            {posts.map((post) => {
              const href = post.slug
                ? `/posts/${encodeURIComponent(post.slug)}`
                : "/#yazilar";

              return (
                <article
                  key={post.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 sm:flex-row sm:items-start"
                >
                  <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-start">
                    {post.coverUrl && (
                      <Link href={href} className="shrink-0">
                        <img
                          src={post.coverUrl}
                          alt={post.title}
                          className="aspect-video w-full rounded-lg border border-slate-200 bg-slate-100 object-cover sm:h-20 sm:w-28"
                        />
                      </Link>
                    )}

                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        <Link
                          href={href}
                          className="hover:underline hover:underline-offset-4"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      {post.excerpt && (
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {post.excerpt}
                        </p>
                      )}

                      {post.tags.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <time className="shrink-0 text-xs font-medium text-slate-500">
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString("tr-TR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "Taslak"}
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
