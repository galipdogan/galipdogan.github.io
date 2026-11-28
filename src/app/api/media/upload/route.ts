import { uploadMedia } from "../../../../application/use-cases/media/uploadMedia";
import { createServices } from "../../../../infrastructure/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData();
  const entry = form.get("file");
  if (!(entry instanceof File)) {
    return Response.json({ error: "File is required" }, { status: 400 });
  }

  const services = createServices();
  const result = await uploadMedia(services, {
    fileName: entry.name,
    contentType: entry.type,
    data: new Uint8Array(await entry.arrayBuffer()),
  });

  if (!result.ok && result.reason === "unauthorized") {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!result.ok) {
    return Response.json({ error: "Unsupported or empty file" }, { status: 400 });
  }

  return Response.json(result.file, { status: 201 });
}
