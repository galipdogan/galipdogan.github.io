import "./portfolio-theme.css";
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
  return val.map((item) => (item == null ? "" : String(item).trim())).filter(Boolean);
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
    <div className="pf-page">
      <PortfolioHeader />
      <main>
        <HeroSection />

        <section id="yaklasim" className="pf-section pf-section--subtle">
          <div className="pf-container">
            <div className="pf-section-intro">
              <span className="pf-eyebrow">Nasıl Çalışıyorum?</span>
              <h2 className="pf-section-title">Sürdürülebilir ve Bakımı Kolay Sistemler</h2>
              <p className="pf-section-subtitle">
                Her projede okunabilir kod tabanı, öngörülebilir veri akışı ve
                hızlı dağıtım döngüsü hedeflenir.
              </p>
            </div>

            <div className="pf-features-grid">
              <article className="pf-feature-card">
                <div className="pf-feature-icon">01</div>
                <h3 className="pf-card-title">Modüler Mimari</h3>
                <p className="pf-card-desc">
                  Tek sorumluluk ilkesine göre ayrılmış bileşenler ve bağımsız
                  iş kurallarıyla büyümeye açık yapı.
                </p>
              </article>

              <article className="pf-feature-card">
                <div className="pf-feature-icon">02</div>
                <h3 className="pf-card-title">Güvenli Oturum & İçerik</h3>
                <p className="pf-card-desc">
                  Hash tabanlı oturum doğrulama, yumuşak arşivleme ve sabitlenen
                  yayın tarihleriyle tutarlı içerik yönetimi.
                </p>
              </article>

              <article className="pf-feature-card">
                <div className="pf-feature-icon">03</div>
                <h3 className="pf-card-title">Konteyner Tabanlı Altyapı</h3>
                <p className="pf-card-desc">
                  Docker Compose, sağlık kontrolleri ve kalıcı veri birimleriyle
                  kesintisiz VPS yayını.
                </p>
              </article>
            </div>
          </div>
        </section>

        <FeaturedProjectsSection projects={projects} />
        <LatestPostsSection posts={posts} />

        <div className="pf-container">
          <section className="pf-cta-banner">
            <div>
              <h2 className="pf-cta-title">Bir proje veya teknik fikir mi konuşmak istiyorsunuz?</h2>
              <p className="pf-cta-desc">
                Mimari danışmanlık, tam yığın geliştirme ve sistem tasarımı için ulaşabilirsiniz.
              </p>
            </div>
            <a href="#projeler" className="pf-cta-btn">
              Çalışmaları Gör →
            </a>
          </section>
        </div>
      </main>
      <footer className="pf-container pf-footer">
        <span>© {new Date().getFullYear()} Galip Doğan</span>
        <span>Next.js · PostgreSQL · Clean Architecture</span>
      </footer>
    </div>
  );
}