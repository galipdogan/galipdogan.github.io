"use client";

import type { AdminContentItem } from "./ContentList";

interface AdminStatsGridProps {
  projects: AdminContentItem[];
  posts: AdminContentItem[];
}

export default function AdminStatsGrid({ projects, posts }: AdminStatsGridProps) {
  const allItems = [...projects, ...posts];
  const publishedCount = allItems.filter(
    (i) => i.status === "PUBLISHED" && !i.archivedAt
  ).length;
  const draftCount = allItems.filter(
    (i) => i.status === "DRAFT" && !i.archivedAt
  ).length;
  const archivedCount = allItems.filter((i) => Boolean(i.archivedAt)).length;

  const cards = [
    {
      label: "Toplam Proje",
      value: projects.length,
      hint: "Portföy projeleri",
    },
    {
      label: "Yayındaki İçerik",
      value: publishedCount,
      hint: "Vitrinde görünür (publishedAt sabit)",
    },
    {
      label: "Taslak Kayıtlar",
      value: draftCount,
      hint: "Yayınlanmayı bekleyenler",
    },
    {
      label: "Arşivlenenler",
      value: archivedCount,
      hint: "Yumuşak arşiv (archivedAt)",
    },
  ];

  return (
    <section
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      aria-label="Özet Metrikler"
    >
      {cards.map((card) => (
        <article
          key={card.label}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <p className="text-xs font-medium text-slate-500">{card.label}</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {card.value}
          </p>
          <p className="mt-1 text-xs text-slate-400">{card.hint}</p>
        </article>
      ))}
    </section>
  );
}
