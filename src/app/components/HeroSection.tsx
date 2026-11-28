export default function HeroSection() {
    return (
      <section className="pf-hero">
        <div className="pf-container">
          <span className="pf-eyebrow">Full-Stack Software Engineer</span>
          <h1 className="pf-hero-title">
            Ölçeklenebilir web sistemleri ve temiz yazılım mimarileri.
          </h1>
          <p className="pf-hero-desc">
            Next.js, PostgreSQL ve Clean Architecture ilkeleriyle uçtan uca üretime
            hazır uygulamalar, tip güvenli veri katmanları ve modüler arayüzler
            geliştiriyorum.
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
      </section>
    );
  }