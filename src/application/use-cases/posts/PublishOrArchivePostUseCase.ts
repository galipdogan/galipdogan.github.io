import type { IPostRepository } from "@/domain/repositories/IPostRepository";

export class PostNotFoundError extends Error {
  constructor(postId: string) {
    super(`Yazı bulunamadı: ${postId}`);
    this.name = "PostNotFoundError";
  }
}

export class PublishPostUseCase {
  constructor(private readonly postRepo: IPostRepository) {}

  async execute(postId: string, now: Date = new Date()) {
    const post = await this.postRepo.findById(postId);
    if (!post) throw new PostNotFoundError(postId);

    post.publish(now);
    await this.postRepo.save(post.toProps());
    return post.toProps();
  }
}

export class ArchivePostUseCase {
  constructor(private readonly postRepo: IPostRepository) {}

  async execute(postId: string, now: Date = new Date()) {
    const post = await this.postRepo.findById(postId);
    if (!post) throw new PostNotFoundError(postId);

    post.archive(now);
    await this.postRepo.save(post.toProps());
    return post.toProps();
  }
}
