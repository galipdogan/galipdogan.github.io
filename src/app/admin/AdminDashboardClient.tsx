"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar, { type AdminSectionKey } from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminStatsGrid from "./AdminStatsGrid";
import MediaUploadBox from "./MediaUploadBox";
import ContentForm, {
  type EditableContentPayload,
  type SavedAdminContent,
} from "./ContentForm";
import ContentList, { type AdminContentItem } from "./ContentList";

export type AdminProjectItem = AdminContentItem;
export type AdminPostItem = AdminContentItem;

interface AdminDashboardClientProps {
  adminName: string;
  adminEmail: string;
  expiresAtIso: string;
  initialProjects: AdminProjectItem[];
  initialPosts: AdminPostItem[];
}

const SECTION_LABELS: Record<AdminSectionKey, string> = {
  overview: "Genel Bakış",
  projects: "Projeler",
  posts: "Yazılar",
  editor: "İçerik Editörü",
};

export default function AdminDashboardClient({
  adminName,
  adminEmail,
  expiresAtIso,
  initialProjects,
  initialPosts,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<AdminSectionKey>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projects, setProjects] = useState<AdminProjectItem[]>(initialProjects);
  const [posts, setPosts] = useState<AdminPostItem[]>(initialPosts);
  const [uploadedCoverUrl, setUploadedCoverUrl] = useState<string>("");
  const [editingItem, setEditingItem] = useState<EditableContentPayload | null>(null);

  function startEdit(entityType: "project" | "post", item: AdminContentItem) {
    setUploadedCoverUrl("");
    setEditingItem({
      id: item.id,
      entityType,
      title: item.title,
      slug: item.slug,
      summaryOrExcerpt: item.summaryOrExcerpt,
      content: item.content ?? "",
      coverUrl: item.coverUrl,
      metaList: item.metaList ?? "",
      status: item.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
    });
    setActiveSection("editor");
  }

  function handleCreated(type: "project" | "post", item: SavedAdminContent) {
    if (type === "project") {
      setProjects((prev) => [item, ...prev]);
      setActiveSection("projects");
    } else {
      setPosts((prev) => [item, ...prev]);
      setActiveSection("posts");
    }
    setEditingItem(null);
    router.refresh();
  }

  function handleSavedUpdate(type: "project" | "post", saved: SavedAdminContent) {
    if (type === "project") {
      setProjects((prev) =>
        prev.map((p) => (p.id === saved.id ? { ...p, ...saved } : p))
      );
      setActiveSection("projects");
    } else {
      setPosts((prev) =>
        prev.map((p) => (p.id === saved.id ? { ...p, ...saved } : p))
      );
      setActiveSection("posts");
    }
    setEditingItem(null);
    router.refresh();
  }

  function handleProjectListUpdated(updated: AdminContentItem) {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    router.refresh();
  }

  function handlePostListUpdated(updated: AdminContentItem) {
    setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <AdminSidebar
        activeSection={activeSection}
        projectCount={projects.length}
        postCount={posts.length}
        mobileOpen={mobileMenuOpen}
        onSelect={(sec) => {
          if (sec === "editor") {
            setEditingItem(null);
          }
          setActiveSection(sec);
        }}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          sectionTitle={
            activeSection === "editor" && editingItem
              ? `Düzenle: ${editingItem.title}`
              : SECTION_LABELS[activeSection]
          }
          adminName={adminName}
          adminEmail={adminEmail}
          expiresAtIso={expiresAtIso}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-7 px-6 py-7">
          <AdminStatsGrid projects={projects} posts={posts} />

          <MediaUploadBox
            onUploaded={(url) => {
              setUploadedCoverUrl(url);
            }}
          />

          {(activeSection === "overview" || activeSection === "projects") && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold tracking-tight text-slate-900">
                  Projeler ({projects.length})
                </h2>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                  onClick={() => {
                    setEditingItem(null);
                    setActiveSection("editor");
                  }}
                >
                  + Yeni Proje / Yazı
                </button>
              </div>
              <ContentList
                entityType="project"
                items={projects}
                onUpdated={handleProjectListUpdated}
                onEdit={(item) => startEdit("project", item)}
              />
            </section>
          )}

          {(activeSection === "overview" || activeSection === "posts") && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold tracking-tight text-slate-900">
                  Yazılar ({posts.length})
                </h2>
              </div>
              <ContentList
                entityType="post"
                items={posts}
                onUpdated={handlePostListUpdated}
                onEdit={(item) => startEdit("post", item)}
              />
            </section>
          )}

          {activeSection === "editor" && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold tracking-tight text-slate-900">
                  {editingItem ? "Mevcut Kaydı Düzenle" : "Yeni Proje veya Yazı"}
                </h2>
              </div>
              <ContentForm
                initialCoverUrl={uploadedCoverUrl}
                editingItem={editingItem}
                onCancelEdit={() => {
                  setEditingItem(null);
                  setActiveSection("posts");
                }}
                onCreated={handleCreated}
                onUpdated={handleSavedUpdate}
              />
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
