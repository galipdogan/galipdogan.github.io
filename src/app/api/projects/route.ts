import { NextResponse } from "next/server";
import { db } from "@/infrastructure/db/prisma";
import { requireAdminSession, UnauthorizedAdminError } from "@/infrastructure/security/RequireAdminSession";
import { PrismaProjectRepository } from "@/infrastructure/db/repositories/PrismaProjectRepository";
import { SaveProjectUseCase } from "@/application/use-cases/projects/ProjectLifecycle";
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
      return NextResponse.json({ error: "Proje başlığı zorunludur." }, { status: 400 });
    }

    const rawSlug = typeof body?.slug === "string" && body.slug.trim() ? body.slug : title;
    const slug = toSlug(rawSlug);
    const status =
      typeof body?.status === "string" && isPublishStatus(body.status)
        ? body.status
        : PublishStatus.Draft;

    const techStack = Array.isArray(body?.techStack)
      ? body.techStack.map((t: unknown) => String(t).trim()).filter(Boolean)
      : typeof body?.techStack === "string"
      ? body.techStack.split(",").map((t: string) => t.trim()).filter(Boolean)
      : [];

    const repo = new PrismaProjectRepository(db);
    const useCase = new SaveProjectUseCase(repo);

    const saved = await useCase.execute({
      title,
      slug,
      summary: typeof body?.summary === "string" ? body.summary.trim() : "",
      content: typeof body?.content === "string" ? body.content : "",
      coverUrl: typeof body?.coverUrl === "string" && body.coverUrl.trim() ? body.coverUrl.trim() : null,
      repoUrl: typeof body?.repoUrl === "string" && body.repoUrl.trim() ? body.repoUrl.trim() : null,
      liveUrl: typeof body?.liveUrl === "string" && body.liveUrl.trim() ? body.liveUrl.trim() : null,
      techStack,
      featured: Boolean(body?.featured),
      sortOrder: typeof body?.sortOrder === "number" ? body.sortOrder : 0,
      status,
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    if (err instanceof UnauthorizedAdminError) {
      return NextResponse.json({ error: err.message }, { status: 401 });
    }
    console.error("POST /api/projects error:", err);
    return NextResponse.json({ error: "Proje kaydedilemedi." }, { status: 500 });
  }
}