function intEnv(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;

  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`Invalid environment variable: ${name}`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  sessionCookieName: process.env.SESSION_COOKIE_NAME ?? "admin_session",
  sessionTtlSeconds: intEnv("SESSION_TTL_SECONDS", 60 * 60 * 24 * 7),
  uploadDir: process.env.UPLOAD_DIR ?? "public/uploads",
};
