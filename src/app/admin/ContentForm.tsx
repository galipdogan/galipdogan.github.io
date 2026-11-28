"use client";

import { useEffect, useState, type FormEvent } from "react";

export interface EditableContentPayload {
  id: string;
  entityType: "project" | "post";
  title: string;
  slug: string;
  summaryOrExcerpt: string;
  content: string;
  coverUrl: string | null;
  metaList: string;
  status: "DRAFT" | "PUBLISHED";
}

export interface SavedAdminContent {
  id: string;
  title: string;
  slug: string;
  summaryOrExcerpt: string;
  content: string;
  metaList: string;
  coverUrl: string | null;
  status: string;
  publishedAt: string | null;
  archivedAt: string | null;
}

interface ContentFormProps {
  initialCoverUrl?: string;
  editingItem?: EditableContentPayload | null;
  onCancelEdit?: () => void;
  onCreated?: (type: "project" | "post", item: SavedAdminContent) => void;
  onUpdated?: (type: "project" | "post", item: SavedAdminContent) => void;
}

function normalizeStatus(val: unknown): "DRAFT" | "PUBLISHED" {
  return val === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
}

function arrayToCommaString(val: unknown): string | undefined {
  if (!Array.isArray(val)) return undefined;
  return val
    .map((v) => (v == null ? "" : String(v).trim()))
    .filter(Boolean)
    .join(", ");
}

export default function ContentForm({
  initialCoverUrl = "",
  editingItem = null,
  onCancelEdit,
  onCreated,
  onUpdated,
}: ContentFormProps) {
  const isEditing = Boolean(editingItem);

  const [entityType, setEntityType] = useState<"project" | "post">("post");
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
    setError(null);
    setMessage(null);

    if (editingItem) {
      setEntityType(editingItem.entityType);
      setTitle(editingItem.title);
      setSlug(editingItem.slug);
      setCoverUrl(editingItem.coverUrl ?? "");
      setSummaryOrExcerpt(editingItem.summaryOrExcerpt);
      setMetaList(editingItem.metaList);
      setContent(editingItem.content);
      setStatus(normalizeStatus(editingItem.status));
    } else {
      setTitle("");
      setSlug("");
      setCoverUrl(initialCoverUrl);
      setSummaryOrExcerpt("");
      setMetaList("");
      setContent("");
      setStatus("DRAFT");
    }
  }, [editingItem, initialCoverUrl]);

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
      const baseEndpoint = entityType === "project" ? "/api/projects" : "/api/posts";
      const endpoint =
        isEditing && editingItem ? `${baseEndpoint}/${editingItem.id}` : baseEndpoint;
      const method = isEditing ? "PATCH" : "POST";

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
              ...(isEditing ? {} : { featured: false, sortOrder: 0 }),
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
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data?.error ?? "Kayıt işlemi başarısız oldu.");
        return;
      }

      const summaryField = entityType === "project" ? data.summary : data.excerpt;
      const parsedMeta = arrayToCommaString(
        entityType === "project" ? data.techStack : data.tags
      );

      const savedItem: SavedAdminContent = {
        id: String(data.id ?? editingItem?.id ?? ""),
        title: String(data.title ?? title),
        slug: String(data.slug ?? slug),
        summaryOrExcerpt:
          summaryField !== undefined ? String(summaryField) : summaryOrExcerpt,
        content: data.content !== undefined ? String(data.content) : content,
        metaList: parsedMeta !== undefined ? parsedMeta : metaList,
        coverUrl:
          data.coverUrl !== undefined
            ? data.coverUrl
              ? String(data.coverUrl)
              : null
            : coverUrl.trim() || null,
        status: String(data.status ?? status),
        publishedAt:
          data.publishedAt !== undefined
            ? data.publishedAt
              ? String(data.publishedAt)
              : null
            : (editingItem ? null : null),
        archivedAt:
          data.archivedAt !== undefined
            ? data.archivedAt
              ? String(data.archivedAt)
              : null
            : null,
      };

      if (isEditing) {
        onUpdated?.(entityType, savedItem);
        setMessage(`${entityType === "project" ? "Proje" : "Yazı"} güncellendi.`);
      } else {
        onCreated?.(entityType, savedItem);
        setTitle("");
        setSlug("");
        setSummaryOrExcerpt("");
        setMetaList("");
        setContent("");
        setStatus("DRAFT");
        setMessage(`${entityType === "project" ? "Proje" : "Yazı"} kaydedildi.`);
      }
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
            <label className="admin-label" htmlFor="content-type">
              Tür
            </label>
            <select
              id="content-type"
              className="admin-select"
              disabled={isEditing}
              value={entityType}
              onChange={(e) => setEntityType(e.target.value as "project" | "post")}
            >
              <option value="post">Yazı</option>
              <option value="project">Proje</option>
            </select>
          </div>

          <div className="admin-field">
            <label className="admin-label" htmlFor="content-status">
              Durum
            </label>
            <select
              id="content-status"
              className="admin-select"
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "DRAFT" | "PUBLISHED")
              }
            >
              <option value="DRAFT">DRAFT</option>
              <option value="PUBLISHED">PUBLISHED</option>
            </select>
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="content-title">
            Başlık
          </label>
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
          <label className="admin-label" htmlFor="content-slug">
            Slug
          </label>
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
          <label className="admin-label" htmlFor="content-cover">
            Kapak / İçerik Görseli URL
          </label>
          <div className="admin-form-row">
            <input
              id="content-cover"
              className="admin-input"
              style={{ flex: 1, minWidth: "220px" }}
              type="text"
              placeholder="/uploads/... (üstteki kutudan yükleyebilir veya URL girebilirsin)"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
            />
            {coverUrl.trim() && (
              <button
                type="button"
                className="admin-btn"
                onClick={() => setCoverUrl("")}
              >
                Görseli Kaldır
              </button>
            )}
          </div>
          {coverUrl.trim() && (
            <img
              src={coverUrl.trim()}
              alt="Görsel ön izleme"
              className="admin-thumb"
              style={{ width: "120px", height: "76px", marginTop: "0.25rem" }}
            />
          )}
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="content-summary">
            {entityType === "project" ? "Özet" : "Kısa Özet (Excerpt)"}
          </label>
          <input
            id="content-summary"
            className="admin-input"
            type="text"
            placeholder={
              entityType === "project" ? "Proje özeti" : "Yazı özeti"
            }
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
          <label className="admin-label" htmlFor="content-body">
            İçerik
          </label>
          <textarea
            id="content-body"
            className="admin-textarea"
            rows={7}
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
            {saving
              ? "Kaydediliyor..."
              : isEditing
              ? "Değişiklikleri Kaydet"
              : "Kaydet"}
          </button>

          {isEditing && onCancelEdit && (
            <button
              type="button"
              className="admin-btn"
              disabled={saving}
              onClick={onCancelEdit}
            >
              İptal
            </button>
          )}
        </div>

        {error && <p className="admin-alert admin-alert--error">{error}</p>}
        {message && <p className="admin-alert admin-alert--success">{message}</p>}
      </form>
    </section>
  );
}