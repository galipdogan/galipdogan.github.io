export const PublishStatus = {
  Draft: "DRAFT",
  Published: "PUBLISHED",
} as const;

export type PublishStatus = (typeof PublishStatus)[keyof typeof PublishStatus];

export function isPublishStatus(value: string): value is PublishStatus {
  return value === PublishStatus.Draft || value === PublishStatus.Published;
}
