"use client";

import { useEffect, useState, type FormEvent } from "react";

export interface CreatedAdminContent {
  id: string;
  title: string;
  slug: string;
  summaryOrExcerpt: string;
  coverUrl: string | null;
  status: string;
  publishedAt: string | null;
  archivedAt: string | null;
}

interface ContentFormProps {
  initialCoverUrl?: string;
  onCreated?: (type: "project" | "post", item: CreatedAdminContent) => void;
}

export default function ContentForm({ initialCoverUrl = "", onCreated }: ContentFormProps) {
  const [entityType, setEntityType] = useState<"project" | "post">("project");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [coverUrl, setCoverUrl] = useState(initialCoverUrl);
  const [summaryOrExcerpt, setSummaryOrExcerpt] = useState("");
  const [metaList, setMetaList] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">("DRAFT");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialCoverUrl) {
      setCoverUrl(initialCoverUrl);
    }
  }, [initialCoverUrl]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setSaving(true);

    try {
      const endpoint = entityType === "project" ? "/api/projects" : "/api/posts";
      const payload =
        entityType === "project"
          ? {
              title,
              slug,
              summary: summaryOrExcerpt,
              content,
              coverUrl: coverUrl.trim() || null,
              techStack: metaList,
              status,
              featured: false,
              sortOrder: 0,
            }
          : {
              title,
              slug,
              excerpt: summaryOrExcerpt,
              content,
              coverUrl: coverUrl.trim() || null,
              tags: metaList,
              status,
            };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data?.error ?? "Kayıt oluşturulamadı.");
        return;
      }

      onCreated?.(entityType, {
        id: String(data.id),
        title: String(data.title ?? title),
        slug: String(data.slug ?? slug),
        summaryOrExcerpt: String(
          entityType === "project"
            ? (data.summary ?? summaryOrExcerpt)
            : (data.excerpt ?? summaryOrExcerpt)
        ),
        coverUrl: data.coverUrl ? String(data.coverUrl) : null,
        status: String(data.status ?? status),
        publishedAt: data.publishedAt ? String(data.publishedAt) : null,
        archivedAt: data.archivedAt ? String(data.archivedAt) : null,
      });

      setTitle("");
      setSlug("");
      setSummaryOrExcerpt("");
      setMetaList("");
      setContent("");
      setStatus("DRAFT");
      setMessage(`${entityType === "project" ? "Proje" : "Yazı"} kaydedildi.`);
    } catch {
      setError("Ağ hatası oluştu.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="admin-card">
      <form onSubmit={handleSubmit} className="admin-form">
        <div className="admin-form-row">
          <div className="admin-field">
            <label className="admin-label" htmlFor="content-type">Tür</label>
            <select
              id="content-type"
              className="admin-select"
              value={entityType}
              onChange={(e) => setEntityType(e.target.value as "project" | "post")}
            >
              <option value="project">Proje</option>
              <option value="post">Yazı</option>
            </select>
          </div>

          <div className="admin-field">
            <label className="admin-label" htmlFor="content-status">Durum</label>
            <select
              id="content-status"
              className="admin-select"
              value={status}
              onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
            >
              <option value="DRAFT">DRAFT</option>
              <option value="PUBLISHED">PUBLISHED</option>
            </select>
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="content-title">Başlık</label>
          <input
            id="content-title"
            className="admin-input"
            type="text"
            required
            placeholder="Başlık"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="content-slug">Slug</label>
          <input
            id="content-slug"
            className="admin-input"
            type="text"
            placeholder="slug-ornegi (boşsa başlıktan üretilir)"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="content-cover">Kapak Görseli URL</label>
          <input
            id="content-cover"
            className="admin-input"
            type="text"
            placeholder="/uploads/..."
            value={coverUrl}
            onChange={(e) => setCoverUrl(e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="content-summary">
            {entityType === "project" ? "Özet" : "Kısa Özet (Excerpt)"}
          </label>
          <input
            id="content-summary"
            className="admin-input"
            type="text"
            placeholder={entityType === "project" ? "Proje özeti" : "Yazı özeti"}
            value={summaryOrExcerpt}
            onChange={(e) => setSummaryOrExcerpt(e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="content-meta">
            {entityType === "project" ? "Teknolojiler" : "Etiketler"}
          </label>
          <input
            id="content-meta"
            className="admin-input"
            type="text"
            placeholder={
              entityType === "project"
                ? "Next.js, PostgreSQL, Prisma"
                : "architecture, nextjs"
            }
            value={metaList}
            onChange={(e) => setMetaList(e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="content-body">İçerik</label>
          <textarea
            id="content-body"
            className="admin-textarea"
            rows={5}
            placeholder="İçerik"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="admin-form-row">
          <button
            type="submit"
            className="admin-btn admin-btn--primary"
            disabled={saving}
          >
            {saving ? "Kaydediliyor..." : "Kaydet"}
          </button>
        </div>

        {error && <p className="admin-alert admin-alert--error">{error}</p>}
        {message && <p className="admin-alert admin-alert--success">{message}</p>}
      </form>
    </section>
  );
}