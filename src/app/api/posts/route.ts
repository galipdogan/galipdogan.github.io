import { NextResponse } from "next/server";
import { db } from "@/infrastructure/db/prisma";
import { requireAdminSession, UnauthorizedAdminError } from "@/infrastructure/security/RequireAdminSession";
import { PrismaPostRepository } from "@/infrastructure/db/repositories/PrismaPostRepository";
import { PublishStatus, isPublishStatus } from "@/domain/value-objects/PublishStatus";

export const runtime = "nodejs";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9ğüşıöç\s-]/gi, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function POST(request: Request) {
  try {
    await requireAdminSession();

    const body = await request.json().catch(() => null);
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    if (!title) {
      return NextResponse.json({ error: "Yazı başlığı zorunludur." }, { status: 400 });
    }

    const rawSlug = typeof body?.slug === "string" && body.slug.trim() ? body.slug : title;
    const slug = toSlug(rawSlug);
    const status =
      typeof body?.status === "string" && isPublishStatus(body.status)
        ? body.status
        : PublishStatus.Draft;

    const tags = Array.isArray(body?.tags)
      ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : typeof body?.tags === "string"
      ? body.tags.split(",").map((t: string) => t.trim()).filter(Boolean)
      : [];

    const now = new Date();
    const publishedAt = status === PublishStatus.Published ? now : null;

    const repo = new PrismaPostRepository(db);
    const saved = await repo.save({
      title,
      slug,
      excerpt: typeof body?.excerpt === "string" ? body.excerpt.trim() : "",
      content: typeof body?.content === "string" ? body.content : "",
      coverUrl: typeof body?.coverUrl === "string" && body.coverUrl.trim() ? body.coverUrl.trim() : null,
      tags,
      status,
      publishedAt,
      archivedAt: null,
    });

    return NextResponse.json(saved.toProps(), { status: 201 });
  } catch (err) {
    if (err instanceof UnauthorizedAdminError) {
      return NextResponse.json({ error: err.message }, { status: 401 });
    }
    console.error("POST /api/posts error:", err);
    return NextResponse.json({ error: "Yazı kaydedilemedi." }, { status: 500 });
  }
}