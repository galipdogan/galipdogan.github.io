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
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
        {emptyLabel}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Kapak</th>
              <th className="px-4 py-3">Başlık &amp; Slug</th>
              <th className="px-4 py-3">Durum</th>
              <th className="px-4 py-3">İlk Yayın</th>
              <th className="px-4 py-3 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {items.map((item) => {
              const isBusy = busyId === item.id;
              const isPublished = item.status === "PUBLISHED";
              const isArchived = Boolean(item.archivedAt);

              return (
                <tr
                  key={item.id}
                  className={isArchived ? "bg-slate-50/80 opacity-75" : "hover:bg-slate-50/50"}
                >
                  <td className="px-4 py-3">
                    {item.coverUrl ? (
                      <img
                        src={item.coverUrl}
                        alt={item.title}
                        className="h-11 w-16 rounded-md border border-slate-200 bg-slate-100 object-cover"
                      />
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>

                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{item.title}</div>
                    <div className="text-xs text-slate-500">/{item.slug}</div>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isPublished
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
                            : "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200"
                        }`}
                      >
                        {item.status}
                      </span>
                      {isArchived && (
                        <span className="inline-flex items-center rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                          ARŞİVLİ
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-4 py-3 text-xs text-slate-500">
                    {item.publishedAt
                      ? new Date(item.publishedAt).toLocaleString("tr-TR")
                      : "—"}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {onEdit && (
                        <button
                          type="button"
                          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                          disabled={isBusy}
                          onClick={() => onEdit(item)}
                        >
                          Düzenle
                        </button>
                      )}

                      <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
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
                          className="inline-flex items-center justify-center rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
                          disabled={isBusy}
                          onClick={() => sendPatch(item.id, { action: "restore" })}
                        >
                          Geri Al
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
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
    </div>
  );
}
