import Link from "next/link";
import "./portfolio-theme.css";
import PortfolioHeader from "./components/PortfolioHeader";

export default function NotFound() {
  return (
    <div className="pf-page">
      <PortfolioHeader />

      <main className="pf-container pf-notfound">
        <span className="pf-notfound-code">404 · Sayfa Bulunamadı</span>
        <h1 className="pf-notfound-title">
          Aradığınız sayfa veya içerik mevcut değil.
        </h1>
        <p className="pf-notfound-desc">
          Bağlantı hatalı olabilir ya da ilgili proje veya yazı taslak/arşiv
          durumuna alınmış olabilir.
        </p>

        <div className="pf-hero-actions">
          <Link href="/" className="pf-btn pf-btn--primary">
            Anasayfaya Dön
          </Link>
          <Link href="/#projeler" className="pf-btn">
            Projeler
          </Link>
          <Link href="/#yazilar" className="pf-btn">
            Yazılar
          </Link>
        </div>
      </main>

      <footer className="pf-container pf-footer">
        <span>© {new Date().getFullYear()} Galip Doğan</span>
        <span>Next.js · PostgreSQL · Clean Architecture</span>
      </footer>
    </div>
  );
}