import { NextResponse } from "next/server";
import { db } from "@/infrastructure/db/prisma";
import { requireAdminSession, UnauthorizedAdminError } from "@/infrastructure/security/RequireAdminSession";
import { PrismaProjectRepository } from "@/infrastructure/db/repositories/PrismaProjectRepository";
import {
  SaveProjectUseCase,
  ArchiveProjectUseCase,
  RestoreProjectUseCase,
  ProjectNotFoundError,
} from "@/application/use-cases/projects/ProjectLifecycle";
import { isPublishStatus } from "@/domain/value-objects/PublishStatus";
import type { ProjectInput } from "@/domain/repositories/IProjectRepository";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    const repo = new PrismaProjectRepository(db);

    if (body?.action === "archive") {
      const archived = await new ArchiveProjectUseCase(repo).execute(id);
      return NextResponse.json(archived);
    }

    if (body?.action === "restore") {
      const restored = await new RestoreProjectUseCase(repo).execute(id);
      return NextResponse.json(restored);
    }

    const existing = await repo.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Proje bulunamadı." }, { status: 404 });
    }

    const existingRow = existing as unknown as Record<string, unknown>;
    const nextStatus =
      typeof body?.status === "string" && isPublishStatus(body.status)
        ? body.status
        : existing.status;

    const nextTechStack = Array.isArray(body?.techStack)
      ? body.techStack.map((t: unknown) => String(t).trim()).filter(Boolean)
      : typeof body?.techStack === "string"
      ? body.techStack.split(",").map((t: string) => t.trim()).filter(Boolean)
      : existing.techStack;

    const updated = await new SaveProjectUseCase(repo).execute({
      id: existing.id,
      title: typeof body?.title === "string" ? body.title.trim() : existing.title,
      slug: typeof body?.slug === "string" ? body.slug.trim() : existing.slug,
      summary: typeof body?.summary === "string" ? body.summary.trim() : existing.summary,
      content: typeof body?.content === "string" ? body.content : existing.content,
      coverUrl:
        body?.coverUrl !== undefined
          ? body.coverUrl
            ? String(body.coverUrl).trim()
            : null
          : existing.coverUrl,
      repoUrl:
        body?.repoUrl !== undefined
          ? body.repoUrl
            ? String(body.repoUrl).trim()
            : null
          : existing.repoUrl,
      liveUrl:
        body?.liveUrl !== undefined
          ? body.liveUrl
            ? String(body.liveUrl).trim()
            : null
          : existing.liveUrl,
      techStack: nextTechStack,
      featured: typeof body?.featured === "boolean" ? body.featured : existing.featured,
      sortOrder: typeof body?.sortOrder === "number" ? body.sortOrder : existing.sortOrder,
      status: nextStatus,
      archivedAt: (existingRow.archivedAt as Date | null) ?? null,
    } as Omit<ProjectInput, "publishedAt">);

    return NextResponse.json(updated);
  } catch (err) {
    if (err instanceof UnauthorizedAdminError) {
      return NextResponse.json({ error: err.message }, { status: 401 });
    }
    if (err instanceof ProjectNotFoundError) {
      return NextResponse.json({ error: err.message }, { status: 404 });
    }
    console.error("PATCH /api/projects/[id] error:", err);
    return NextResponse.json({ error: "Proje güncellenemedi." }, { status: 500 });
  }
}