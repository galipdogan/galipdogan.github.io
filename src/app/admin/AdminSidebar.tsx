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
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-4 transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-xs font-extrabold text-white">
              GD
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Portfolio Admin</p>
              <p className="text-xs text-slate-500">İçerik &amp; Medya Yönetimi</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Menü
            </p>
            <nav className="mt-2 space-y-1" aria-label="Admin Menü">
              {navItems.map((item) => {
                const active = activeSection === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                      active
                        ? "bg-slate-900 text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                    onClick={() => handlePick(item.key)}
                  >
                    <span>{item.label}</span>
                    {item.count !== undefined && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          active
                            ? "bg-slate-800 text-slate-100"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-3 px-2 text-xs text-slate-400">
          Clean Architecture · Next.js
        </div>
      </aside>
    </>
  );
}
