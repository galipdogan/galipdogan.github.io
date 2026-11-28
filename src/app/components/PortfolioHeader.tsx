import Link from "next/link";

export default function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-slate-900 hover:text-slate-600"
        >
          Galip.dev
        </Link>

        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-slate-900">
            Ana Sayfa
          </Link>
          <Link href="/#projeler" className="hover:text-slate-900">
            Projeler
          </Link>
          <Link href="/#yazilar" className="hover:text-slate-900">
            Yazılar
          </Link>
        </nav>
      </div>
    </header>
  );
}
