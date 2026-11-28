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
    <header className="ta-header">
      <div className="ta-header-left">
        <button
          type="button"
          className="ta-mobile-toggle"
          onClick={onToggleMobileMenu}
          aria-label="Menüyü Aç/Kapat"
        >
          ☰
        </button>
        <div>
          <h1 className="ta-page-title">{sectionTitle}</h1>
          <p className="ta-breadcrumb">Admin / {sectionTitle}</p>
        </div>
      </div>

      <div className="ta-user-box">
        <div className="ta-user-info">
          <p className="ta-user-name">{adminName}</p>
          <p className="ta-user-meta">
            {adminEmail} · Bitiş: {new Date(expiresAtIso).toLocaleTimeString("tr-TR")}
          </p>
        </div>
        <div className="ta-avatar">{initials || "AD"}</div>
        <button
          type="button"
          className="admin-btn"
          disabled={loggingOut}
          onClick={handleLogout}
        >
          {loggingOut ? "Çıkış..." : "Çıkış Yap"}
        </button>
      </div>
    </header>
  );
}