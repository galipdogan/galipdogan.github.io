
import Link from "next/link";

export default function PortfolioHeader() {
  return (
    <header className="pf-nav">
      <div className="pf-container pf-nav-inner">
        <Link href="/" className="pf-brand">
          <span className="pf-brand-badge">GD</span>
          <span className="pf-brand-name">Galip Doğan</span>
        </Link>

        <nav className="pf-nav-links" aria-label="Ana Navigasyon">
          <Link href="/#yaklasim" className="pf-nav-link">
            Yaklaşım
          </Link>

          <Link href="/#projeler" className="pf-nav-link">
            Projeler
          </Link>

          <Link href="/#yazilar" className="pf-nav-link">
            Yazılar
          </Link>
        </nav>
      </div>
    </header>
  );
}
