export default function HeroSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-6">
        <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          İzmir, Türkiye
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Merhaba, ben Galip Doğan. Full-Stack yazılım geliştiriciyim.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Web, mobil ve masaüstü sistemler inşa ediyor; temiz mimari,
          ölçeklenebilir SaaS platformları ve pratik mühendislik çözümleri
          üzerine çalışıyorum. Burada projelerimi ve teknik notlarımı
          paylaşıyorum.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#projeler"
            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Projelerimi İncele
          </a>
          <a
            href="#yazilar"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900 hover:bg-slate-50"
          >
            Yazıları Oku
          </a>
        </div>
      </div>
    </section>
  );
}
