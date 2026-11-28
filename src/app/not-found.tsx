import Link from "next/link";
import PortfolioHeader from "./components/PortfolioHeader";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40 text-slate-900">
      <PortfolioHeader />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-16">
        <span className="inline-block w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200">
          404 · Sayfa Bulunamadı
        </span>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Aradığınız sayfa veya içerik mevcut değil.
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          Bağlantı hatalı olabilir ya da ilgili proje veya yazı taslak/arşiv
          durumuna alınmış olabilir.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Anasayfaya Dön
          </Link>
          <Link
            href="/#projeler"
            className="inline-flex items-center justify-center rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-50/60"
          >
            Projeler
          </Link>
          <Link
            href="/#yazilar"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Yazılar
          </Link>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-4xl flex-col justify-between gap-2 border-t border-slate-200 px-6 py-7 text-xs text-slate-500 sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Galip Doğan</span>
        <span>Next.js · PostgreSQL · Clean Architecture</span>
      </footer>
    </div>
  );
}
