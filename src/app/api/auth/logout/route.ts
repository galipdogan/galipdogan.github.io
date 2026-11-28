import { logout } from "../../../../application/use-cases/auth/logout";
import { createServices } from "../../../../infrastructure/services";

export const runtime = "nodejs";

export async function POST() {
  const { sessions } = createServices();
  await logout(sessions);
  return Response.json({ ok: true });
}
