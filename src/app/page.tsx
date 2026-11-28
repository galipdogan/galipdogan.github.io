import { db } from "@/infrastructure/db/prisma";
import PortfolioHeader from "./components/PortfolioHeader";
import HeroSection from "./components/HeroSection";
import FeaturedProjectsSection, {
  type PublicProjectCard,
} from "./components/FeaturedProjectsSection";
import LatestPostsSection, {
  type PublicPostRow,
} from "./components/LatestPostsSection";

export const dynamic = "force-dynamic";

function toIsoOrNull(val: unknown): string | null {
  if (!val) return null;
  const d = val instanceof Date ? val : new Date(String(val));
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

function toStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (item == null ? "" : String(item).trim()))
    .filter(Boolean);
}

export default async function HomePage() {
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

  const projects: PublicProjectCard[] = (rawProjects as Record<string, unknown>[])
    .filter((p) => p.status === "PUBLISHED" && !p.archivedAt)
    .sort((a, b) => {
      const aTime = a.publishedAt ? new Date(String(a.publishedAt)).getTime() : 0;
      const bTime = b.publishedAt ? new Date(String(b.publishedAt)).getTime() : 0;
      return bTime - aTime;
    })
    .map((p) => ({
      id: String(p.id),
      title: String(p.title ?? ""),
      slug: String(p.slug ?? ""),
      summary: String(p.summary ?? ""),
      coverUrl: p.coverUrl ? String(p.coverUrl) : null,
      techStack: toStringArray(p.techStack),
      repoUrl: p.repoUrl ? String(p.repoUrl) : null,
      liveUrl: p.liveUrl ? String(p.liveUrl) : null,
    }));

  const posts: PublicPostRow[] = (rawPosts as Record<string, unknown>[])
    .filter((post) => post.status === "PUBLISHED" && !post.archivedAt)
    .sort((a, b) => {
      const aTime = a.publishedAt ? new Date(String(a.publishedAt)).getTime() : 0;
      const bTime = b.publishedAt ? new Date(String(b.publishedAt)).getTime() : 0;
      return bTime - aTime;
    })
    .map((post) => ({
      id: String(post.id),
      title: String(post.title ?? ""),
      slug: String(post.slug ?? ""),
      excerpt: String(post.excerpt ?? ""),
      coverUrl: post.coverUrl ? String(post.coverUrl) : null,
      tags: toStringArray(post.tags),
      publishedAt: toIsoOrNull(post.publishedAt),
    }));

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PortfolioHeader />
      <main>
        <HeroSection />

        <section
          id="yaklasim"
          className="border-b border-slate-200 bg-slate-50/70 py-12"
        >
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-7 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Nasıl Çalışıyorum?
              </span>
              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Sürdürülebilir ve Bakımı Kolay Sistemler
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Her projede okunabilir kod tabanı, öngörülebilir veri akışı ve
                hızlı dağıtım döngüsü hedeflenir.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <article className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-700">
                  01
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  Modüler Mimari
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Tek sorumluluk ilkesine göre ayrılmış bileşenler ve bağımsız
                  iş kurallarıyla büyümeye açık yapı.
                </p>
              </article>

              <article className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-700">
                  02
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  Güvenli Oturum &amp; İçerik
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Hash tabanlı oturum doğrulama, yumuşak arşivleme ve sabitlenen
                  yayın tarihleriyle tutarlı içerik yönetimi.
                </p>
              </article>

              <article className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-700">
                  03
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  Konteyner Tabanlı Altyapı
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Docker Compose, sağlık kontrolleri ve kalıcı veri birimleriyle
                  kesintisiz VPS yayını.
                </p>
              </article>
            </div>
          </div>
        </section>

        <FeaturedProjectsSection projects={projects} />
        <LatestPostsSection posts={posts} />

        <div className="mx-auto max-w-4xl px-6 py-12">
          <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900">
                Bir proje veya teknik fikir mi konuşmak istiyorsunuz?
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Mimari danışmanlık, tam yığın geliştirme ve sistem tasarımı için ulaşabilirsiniz.
              </p>
            </div>
            <a
              href="#projeler"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Çalışmaları Gör →
            </a>
          </section>
        </div>
      </main>

      <footer className="mx-auto flex max-w-4xl flex-col justify-between gap-2 border-t border-slate-200 px-6 py-7 text-xs text-slate-500 sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Galip Doğan</span>
        <span>Next.js · PostgreSQL · Clean Architecture</span>
      </footer>
    </div>
  );
}
