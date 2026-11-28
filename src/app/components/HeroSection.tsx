export default function HeroSection() {
    return (
      <section className="pf-hero">
        <div className="pf-container pf-hero-grid">
          <div>
            <span className="pf-eyebrow">Full-Stack Software Engineer</span>
            <h1 className="pf-hero-title">
              Ölçeklenebilir web sistemleri ve temiz yazılım mimarileri.
            </h1>
            <p className="pf-hero-desc">
              Next.js, PostgreSQL ve Clean Architecture ilkeleriyle uçtan uca
              üretime hazır uygulamalar, tip güvenli veri katmanları ve modüler
              arayüzler geliştiriyorum.
            </p>
  
            <div className="pf-hero-actions">
              <a href="#projeler" className="pf-btn pf-btn--primary">
                Projeleri İncele
              </a>
              <a href="#yazilar" className="pf-btn">
                Teknik Yazılar
              </a>
            </div>
          </div>
  
          <aside className="pf-hero-panel" aria-label="Mimari Odaklar">
            <h2 className="pf-hero-panel-title">Mühendislik Prensipleri</h2>
            <ul className="pf-hero-checklist">
              <li className="pf-hero-checkitem">
                <span className="pf-check-dot">✓</span>
                <span>
                  <strong>Clean Architecture & SOLID:</strong> Domain, uygulama ve
                  altyapı katmanlarının net ayrımı.
                </span>
              </li>
              <li className="pf-hero-checkitem">
                <span className="pf-check-dot">✓</span>
                <span>
                  <strong>Tip Güvenli Veri Katmanı:</strong> PostgreSQL, Prisma 8
                  kontratları ve kontrollü yayın yaşam döngüsü.
                </span>
              </li>
              <li className="pf-hero-checkitem">
                <span className="pf-check-dot">✓</span>
                <span>
                  <strong>Üretime Hazır Dağıtım:</strong> İzole Docker stack,
                  kalıcı medya yönetimi ve güvenli oturum kontrolü.
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    );
  }