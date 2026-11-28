import { NextResponse } from "next/server";
import { logout } from "@/application/use-cases/auth/logout";
import { createServices } from "@/infrastructure/services";
import {
  getRawSessionCookie,
  clearSessionCookie,
} from "@/infrastructure/security/CookieSessionManager";

export const runtime = "nodejs";

export async function POST() {
  try {
    const { sessions } = createServices();
    const rawToken = await getRawSessionCookie();

    if (rawToken) {
      await logout(sessions, rawToken);
    }

    await clearSessionCookie();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/auth/logout error:", err);
    await clearSessionCookie().catch(() => {});
    return NextResponse.json(
      { error: "Çıkış işlemi sırasında bir hata oluştu." },
      { status: 500 }
    );
  }
}