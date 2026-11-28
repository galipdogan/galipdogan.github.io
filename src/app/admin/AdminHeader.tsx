"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface AdminHeaderProps {
  sectionTitle: string;
  adminName: string;
  adminEmail: string;
  expiresAtIso: string;
  onToggleMobileMenu: () => void;
}

export default function AdminHeader({
  sectionTitle,
  adminName,
  adminEmail,
  expiresAtIso,
  onToggleMobileMenu,
}: AdminHeaderProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const initials = adminName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 lg:hidden"
          onClick={onToggleMobileMenu}
          aria-label="Menüyü Aç/Kapat"
        >
          ☰
        </button>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            {sectionTitle}
          </h1>
          <p className="text-xs text-slate-500">Admin / {sectionTitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-xs font-semibold text-slate-900">{adminName}</p>
          <p className="text-[11px] text-slate-500">
            {adminEmail} · Bitiş:{" "}
            {new Date(expiresAtIso).toLocaleTimeString("tr-TR")}
          </p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
          {initials || "AD"}
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 disabled:opacity-50"
          disabled={loggingOut}
          onClick={handleLogout}
        >
          {loggingOut ? "Çıkış..." : "Çıkış Yap"}
        </button>
      </div>
    </header>
  );
}
