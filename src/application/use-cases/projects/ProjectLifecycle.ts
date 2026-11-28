import type { IProjectRepository, ProjectInput } from "@/domain/repositories/IProjectRepository";
import { PublishStatus } from "@/domain/value-objects/PublishStatus";

export class ProjectNotFoundError extends Error {
  constructor(projectId: string) {
    super(`Proje bulunamadı: ${projectId}`);
    this.name = "ProjectNotFoundError";
  }
}

export class SaveProjectUseCase {
  constructor(private readonly projectRepo: IProjectRepository) {}

  async execute(input: Omit<ProjectInput, "publishedAt">, now: Date = new Date()) {
    const existing = input.id ? await this.projectRepo.findById(input.id) : null;

    // publishedAt yalnızca ilk yayında set edilir; sonraki güncellemelerde korunur
    const shouldSetPublishedAt = input.status === PublishStatus.Published;
    const publishedAt = shouldSetPublishedAt
      ? (existing?.publishedAt ?? now)
      : (existing?.publishedAt ?? null);

    const archivedAt = existing?.archivedAt ?? null;

    return this.projectRepo.save({
      ...input,
      publishedAt,
      archivedAt,
    });
  }
}

export class PublishProjectUseCase {
  constructor(private readonly projectRepo: IProjectRepository) {}

  async execute(projectId: string, now: Date = new Date()) {
    const existing = await this.projectRepo.findById(projectId);
    if (!existing) {
      throw new ProjectNotFoundError(projectId);
    }

    // Mevcut publishedAt varsa üzerine yazma; ilk yayında sabitle
    const publishedAt = existing.publishedAt ?? now;

    return this.projectRepo.save({
      ...(existing as unknown as ProjectInput),
      id: existing.id,
      status: PublishStatus.Published,
      publishedAt,
    });
  }
}

export class ArchiveProjectUseCase {
  constructor(private readonly projectRepo: IProjectRepository) {}

  async execute(projectId: string, now: Date = new Date()) {
    const existing = await this.projectRepo.findById(projectId);
    if (!existing) {
      throw new ProjectNotFoundError(projectId);
    }

    return this.projectRepo.save({
      ...(existing as unknown as ProjectInput),
      id: existing.id,
      archivedAt: existing.archivedAt ?? now,
    });
  }
}

export class RestoreProjectUseCase {
  constructor(private readonly projectRepo: IProjectRepository) {}

  async execute(projectId: string) {
    const existing = await this.projectRepo.findById(projectId);
    if (!existing) {
      throw new ProjectNotFoundError(projectId);
    }

    return this.projectRepo.save({
      ...(existing as unknown as ProjectInput),
      id: existing.id,
      archivedAt: null,
    });
  }
}