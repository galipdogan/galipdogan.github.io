import { CookieSessionManager, getRawSessionCookie } from "./CookieSessionManager";

export class UnauthorizedAdminError extends Error {
  constructor(message = "Yetkisiz erişim: geçerli admin oturumu bulunamadı.") {
    super(message);
    this.name = "UnauthorizedAdminError";
  }
}

const sessionManager = new CookieSessionManager();

export async function requireAdminSession() {
  const rawToken = await getRawSessionCookie();
  const session = await sessionManager.verifySession(rawToken);

  if (!session) {
    throw new UnauthorizedAdminError();
  }

  return session;
}