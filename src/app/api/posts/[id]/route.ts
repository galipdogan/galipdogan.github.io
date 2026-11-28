import { NextResponse } from "next/server";
import { db } from "@/infrastructure/db/prisma";
import {
  requireAdminSession,
  UnauthorizedAdminError,
} from "@/infrastructure/security/RequireAdminSession";
import { PrismaPostRepository } from "@/infrastructure/db/repositories/PrismaPostRepository";
import {
  PublishStatus,
  isPublishStatus,
} from "@/domain/value-objects/PublishStatus";

export const runtime = "nodejs";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9ğüşıöç\s-]/gi, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    await requireAdminSession();
    const { id } = await context.params;

    const repo = new PrismaPostRepository(db);
    const existing = await repo.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Yazı bulunamadı." }, { status: 404 });
    }

    const existingProps = existing.toProps();

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Geçersiz istek gövdesi." },
        { status: 400 }
      );
    }

    const now = new Date();

    // Yumuşak arşivleme / geri alma aksiyonları
    if (body.action === "archive") {
      const saved = await repo.save({
        id: existingProps.id,
        title: existingProps.title,
        slug: existingProps.slug,
        excerpt: existingProps.excerpt,
        content: existingProps.content,
        coverUrl: existingProps.coverUrl,
        tags: existingProps.tags,
        status: existingProps.status,
        publishedAt: existingProps.publishedAt,
        archivedAt: existingProps.archivedAt ?? now,
      });
      return NextResponse.json(saved.toProps());
    }

    if (body.action === "restore") {
      const saved = await repo.save({
        id: existingProps.id,
        title: existingProps.title,
        slug: existingProps.slug,
        excerpt: existingProps.excerpt,
        content: existingProps.content,
        coverUrl: existingProps.coverUrl,
        tags: existingProps.tags,
        status: existingProps.status,
        publishedAt: existingProps.publishedAt,
        archivedAt: null,
      });
      return NextResponse.json(saved.toProps());
    }

    const nextStatus =
      typeof body.status === "string" && isPublishStatus(body.status)
        ? body.status
        : existingProps.status;

    // İlk kez PUBLISHED olduğunda publishedAt sabitlenir
    const nextPublishedAt =
      nextStatus === PublishStatus.Published
        ? existingProps.publishedAt ?? now
        : existingProps.publishedAt;

    const nextTitle =
      typeof body.title === "string" && body.title.trim()
        ? body.title.trim()
        : existingProps.title;

    const nextSlug =
      typeof body.slug === "string" && body.slug.trim()
        ? toSlug(body.slug)
        : existingProps.slug;

    const nextExcerpt =
      typeof body.excerpt === "string"
        ? body.excerpt.trim()
        : existingProps.excerpt;

    const nextContent =
      typeof body.content === "string" ? body.content : existingProps.content;

    const nextCoverUrl =
      body.coverUrl !== undefined
        ? typeof body.coverUrl === "string" && body.coverUrl.trim()
          ? body.coverUrl.trim()
          : null
        : existingProps.coverUrl;

    const nextTags = Array.isArray(body.tags)
      ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : typeof body.tags === "string"
      ? body.tags
          .split(",")
          .map((t: string) => t.trim())
          .filter(Boolean)
      : existingProps.tags;

    const saved = await repo.save({
      id: existingProps.id,
      title: nextTitle,
      slug: nextSlug,
      excerpt: nextExcerpt,
      content: nextContent,
      coverUrl: nextCoverUrl,
      tags: nextTags,
      status: nextStatus,
      publishedAt: nextPublishedAt,
      archivedAt: existingProps.archivedAt,
    });

    return NextResponse.json(saved.toProps());
  } catch (err) {
    if (err instanceof UnauthorizedAdminError) {
      return NextResponse.json({ error: err.message }, { status: 401 });
    }
    console.error("PATCH /api/posts/[id] error:", err);
    return NextResponse.json(
      { error: "Yazı güncellenemedi." },
      { status: 500 }
    );
  }
}