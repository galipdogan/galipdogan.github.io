"use client";

import { useState } from "react";

export interface AdminContentItem {
  id: string;
  title: string;
  slug: string;
  summaryOrExcerpt: string;
  content?: string;
  metaList?: string;
  coverUrl: string | null;
  status: string;
  publishedAt: string | null;
  archivedAt: string | null;
}

interface ContentListProps {
  entityType: "project" | "post";
  items: AdminContentItem[];
  onUpdated: (updated: AdminContentItem) => void;
  onEdit?: (item: AdminContentItem) => void;
}

function arrayToCommaString(val: unknown): string | undefined {
  if (!Array.isArray(val)) return undefined;
  return val
    .map((v) => (v == null ? "" : String(v).trim()))
    .filter(Boolean)
    .join(", ");
}

export default function ContentList({
  entityType,
  items,
  onUpdated,
  onEdit,
}: ContentListProps) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const baseEndpoint = entityType === "project" ? "/api/projects" : "/api/posts";
  const emptyLabel =
    entityType === "project"
      ? "Henüz proje kaydı bulunmuyor."
      : "Henüz yazı kaydı bulunmuyor.";

  async function sendPatch(id: string, payload: Record<string, unknown>) {
    setError(null);
    setBusyId(id);

    try {
      const res = await fetch(`${baseEndpoint}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data) {
        setError(data?.error ?? "İşlem gerçekleştirilemedi.");
        return;
      }

      const current = items.find((i) => i.id === id);
      if (!current) return;

      const summaryField = entityType === "project" ? data.summary : data.excerpt;
      const rawMeta = entityType === "project" ? data.techStack : data.tags;
      const parsedMeta = arrayToCommaString(rawMeta);

      onUpdated({
        ...current,
        title: String(data.title ?? current.title),
        slug: String(data.slug ?? current.slug),
        summaryOrExcerpt:
          summaryField !== undefined ? String(summaryField) : current.summaryOrExcerpt,
        content: data.content !== undefined ? String(data.content) : current.content,
        metaList: parsedMeta !== undefined ? parsedMeta : current.metaList,
        coverUrl:
          data.coverUrl !== undefined
            ? data.coverUrl
              ? String(data.coverUrl)
              : null
            : current.coverUrl,
        status: String(data.status ?? current.status),
        publishedAt:
          data.publishedAt !== undefined
            ? data.publishedAt
              ? String(data.publishedAt)
              : null
            : current.publishedAt,
        archivedAt:
          data.archivedAt !== undefined
            ? data.archivedAt
              ? String(data.archivedAt)
              : null
            : current.archivedAt,
      });
    } catch {
      setError("Ağ hatası oluştu.");
    } finally {
      setBusyId(null);
    }
  }

  if (items.length === 0) {
    return <p className="admin-empty">{emptyLabel}</p>;
  }

  return (
    <>
      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Kapak</th>
              <th>Başlık & Slug</th>
              <th>Durum</th>
              <th>İlk Yayın</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const isBusy = busyId === item.id;
              const isPublished = item.status === "PUBLISHED";
              const isArchived = Boolean(item.archivedAt);

              return (
                <tr
                  key={item.id}
                  className={isArchived ? "admin-row--archived" : undefined}
                >
                  <td>
                    {item.coverUrl ? (
                      <img
                        src={item.coverUrl}
                        alt={item.title}
                        className="admin-thumb"
                      />
                    ) : (
                      <span className="admin-meta">—</span>
                    )}
                  </td>

                  <td>
                    <div>
                      <strong>{item.title}</strong>
                    </div>
                    <div className="admin-meta">/{item.slug}</div>
                  </td>

                  <td>
                    <span
                      className={`admin-badge ${
                        isPublished ? "admin-badge--published" : "admin-badge--draft"
                      }`}
                    >
                      {item.status}
                    </span>
                    {isArchived && (
                      <>
                        {" "}
                        <span className="admin-badge admin-badge--archived">
                          ARŞİVLİ
                        </span>
                      </>
                    )}
                  </td>

                  <td className="admin-meta">
                    {item.publishedAt
                      ? new Date(item.publishedAt).toLocaleString("tr-TR")
                      : "—"}
                  </td>

                  <td>
                    <div className="admin-actions">
                      {onEdit && (
                        <button
                          type="button"
                          className="admin-btn"
                          disabled={isBusy}
                          onClick={() => onEdit(item)}
                        >
                          Düzenle
                        </button>
                      )}

                      <button
                        type="button"
                        className="admin-btn"
                        disabled={isBusy}
                        onClick={() =>
                          sendPatch(item.id, {
                            status: isPublished ? "DRAFT" : "PUBLISHED",
                          })
                        }
                      >
                        {isPublished ? "Taslağa Çek" : "Yayınla"}
                      </button>

                      {isArchived ? (
                        <button
                          type="button"
                          className="admin-btn admin-btn--success"
                          disabled={isBusy}
                          onClick={() => sendPatch(item.id, { action: "restore" })}
                        >
                          Geri Al
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger"
                          disabled={isBusy}
                          onClick={() => sendPatch(item.id, { action: "archive" })}
                        >
                          Arşivle
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}