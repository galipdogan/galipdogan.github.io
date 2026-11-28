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
    <section className="ta-stats-grid" aria-label="Özet Metrikler">
      {cards.map((card) => (
        <article key={card.label} className="ta-stat-card">
          <p className="ta-stat-label">{card.label}</p>
          <p className="ta-stat-value">{card.value}</p>
          <p className="ta-stat-hint">{card.hint}</p>
        </article>
      ))}
    </section>
  );
}