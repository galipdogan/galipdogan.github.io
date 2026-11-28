"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./admin-theme.css";
import AdminSidebar, { type AdminSectionKey } from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminStatsGrid from "./AdminStatsGrid";
import MediaUploadBox from "./MediaUploadBox";
import ContentForm, { type CreatedAdminContent } from "./ContentForm";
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
  editor: "Yeni Kayıt Oluştur",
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

  function handleCreated(type: "project" | "post", item: CreatedAdminContent) {
    if (type === "project") {
      setProjects((prev) => [item, ...prev]);
      setActiveSection("projects");
    } else {
      setPosts((prev) => [item, ...prev]);
      setActiveSection("posts");
    }
    router.refresh();
  }

  function handleProjectUpdated(updated: AdminContentItem) {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    router.refresh();
  }

  function handlePostUpdated(updated: AdminContentItem) {
    setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    router.refresh();
  }

  return (
    <div className="ta-layout">
      <AdminSidebar
        activeSection={activeSection}
        projectCount={projects.length}
        postCount={posts.length}
        mobileOpen={mobileMenuOpen}
        onSelect={setActiveSection}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="ta-main">
        <AdminHeader
          sectionTitle={SECTION_LABELS[activeSection]}
          adminName={adminName}
          adminEmail={adminEmail}
          expiresAtIso={expiresAtIso}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        />

        <main className="ta-content">
          <AdminStatsGrid projects={projects} posts={posts} />

          <MediaUploadBox
            onUploaded={(url) => {
              setUploadedCoverUrl(url);
            }}
          />

          {(activeSection === "overview" || activeSection === "projects") && (
            <section style={{ marginBottom: "1.75rem" }}>
              <div className="admin-card-header">
                <h2 className="admin-section-title">Projeler ({projects.length})</h2>
                <button
                  type="button"
                  className="admin-btn admin-btn--primary"
                  onClick={() => setActiveSection("editor")}
                >
                  + Yeni Proje / Yazı
                </button>
              </div>
              <ContentList
                entityType="project"
                items={projects}
                onUpdated={handleProjectUpdated}
              />
            </section>
          )}

          {(activeSection === "overview" || activeSection === "posts") && (
            <section style={{ marginBottom: "1.75rem" }}>
              <div className="admin-card-header">
                <h2 className="admin-section-title">Yazılar ({posts.length})</h2>
              </div>
              <ContentList
                entityType="post"
                items={posts}
                onUpdated={handlePostUpdated}
              />
            </section>
          )}

          {activeSection === "editor" && (
            <section>
              <div className="admin-card-header">
                <h2 className="admin-section-title">Yeni Proje veya Yazı</h2>
              </div>
              <ContentForm
                initialCoverUrl={uploadedCoverUrl}
                onCreated={handleCreated}
              />
            </section>
          )}
        </main>
      </div>
    </div>
  );
}