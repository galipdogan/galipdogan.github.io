"use client";

export type AdminSectionKey = "overview" | "projects" | "posts" | "editor";

interface AdminSidebarProps {
  activeSection: AdminSectionKey;
  projectCount: number;
  postCount: number;
  mobileOpen: boolean;
  onSelect: (section: AdminSectionKey) => void;
  onCloseMobile: () => void;
}

export default function AdminSidebar({
  activeSection,
  projectCount,
  postCount,
  mobileOpen,
  onSelect,
  onCloseMobile,
}: AdminSidebarProps) {
  const navItems: { key: AdminSectionKey; label: string; count?: number }[] = [
    { key: "overview", label: "Genel Bakış" },
    { key: "projects", label: "Projeler", count: projectCount },
    { key: "posts", label: "Yazılar", count: postCount },
    { key: "editor", label: "+ Yeni Kayıt" },
  ];

  function handlePick(key: AdminSectionKey) {
    onSelect(key);
    onCloseMobile();
  }

  return (
    <aside className={`ta-sidebar ${mobileOpen ? "ta-sidebar--open" : ""}`}>
      <div>
        <div className="ta-brand">
          <div className="ta-brand-logo">GD</div>
          <div>
            <p className="ta-brand-title">Portfolio Admin</p>
            <p className="ta-brand-sub">İçerik & Medya Yönetimi</p>
          </div>
        </div>

        <div className="ta-nav-group">
          <p className="ta-nav-label">Menü</p>
          <nav className="ta-nav-list" aria-label="Admin Menü">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`ta-nav-item ${
                  activeSection === item.key ? "ta-nav-item--active" : ""
                }`}
                onClick={() => handlePick(item.key)}
              >
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span className="ta-nav-count">{item.count}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="ta-brand-sub" style={{ padding: "0 0.5rem" }}>
        Clean Architecture · Next.js
      </div>
    </aside>
  );
}