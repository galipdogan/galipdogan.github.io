import { login } from "../../../../application/use-cases/auth/login";
import { createServices } from "../../../../infrastructure/services";

export const runtime = "nodejs";

type LoginBody = {
  email: string;
  password: string;
};

function isLoginBody(value: unknown): value is LoginBody {
  if (!value || typeof value !== "object") return false;
  const body = value as Record<string, unknown>;
  return typeof body.email === "string" && body.email.length > 0 && typeof body.password === "string" && body.password.length > 0;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!isLoginBody(payload)) {
    return Response.json({ error: "Email and password are required" }, { status: 400 });
  }

  const services = createServices();
  const ok = await login(services, payload);
  if (!ok) return Response.json({ error: "Invalid credentials" }, { status: 401 });

  return Response.json({ ok: true });
}
