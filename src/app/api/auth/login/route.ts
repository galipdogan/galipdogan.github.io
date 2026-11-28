import { NextResponse } from "next/server";
import { createServices } from "@/infrastructure/services";
import { login } from "@/application/use-cases/auth/login";
import { setSessionCookie } from "@/infrastructure/security/CookieSessionManager";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "E-posta ve şifre zorunludur." },
        { status: 400 }
      );
    }

    const services = createServices();
    const session = await login(services, { email, password });

    if (!session) {
      return NextResponse.json(
        { error: "Geçersiz kimlik bilgileri." },
        { status: 401 }
      );
    }

    await setSessionCookie(session.sessionId, session.expiresAt);

    return NextResponse.json({
      authenticated: true,
      expiresAt: session.expiresAt.toISOString(),
    });
  } catch (err) {
    console.error("POST /api/auth/login error:", err);
    return NextResponse.json(
      { error: "Sunucu hatası oluştu." },
      { status: 500 }
    );
  }
}