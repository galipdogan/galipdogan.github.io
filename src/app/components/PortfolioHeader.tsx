import Link from "next/link";

export default function PortfolioHeader() {
  return (
    <header className="pf-nav">
      <div className="pf-container pf-nav-inner">
        <Link href="/" className="pf-brand">
          Galip Doğan
        </Link>

        <nav className="pf-nav-links" aria-label="Ana Navigasyon">
          <a href="#projeler" className="pf-nav-link">
            Projeler
          </a>
          <a href="#yazilar" className="pf-nav-link">
            Yazılar
          </a>
          <Link href="/admin" className="pf-nav-link">
            Yönetim
          </Link>
        </nav>
      </div>
    </header>
  );
}