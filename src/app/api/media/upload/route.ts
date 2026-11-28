import { NextResponse } from "next/server";
import { requireAdminSession, UnauthorizedAdminError } from "@/infrastructure/security/RequireAdminSession";
import { LocalDiskFileStorage, MAX_UPLOAD_SIZE_BYTES } from "@/infrastructure/storage/LocalDiskFileStorage";

const storage = new LocalDiskFileStorage();

export async function POST(request: Request) {
  try {
    await requireAdminSession();

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "'file' alanında geçerli bir dosya gönderilmelidir." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_UPLOAD_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Dosya boyutu en fazla 5 MB olabilir." },
        { status: 413 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const saved = await storage.saveImage({
      buffer,
      mimeType: file.type,
      originalName: file.name,
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    if (err instanceof UnauthorizedAdminError) {
      return NextResponse.json({ error: err.message }, { status: 401 });
    }
    if (err instanceof Error) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Dosya yükleme sırasında hata oluştu." }, { status: 500 });
  }
}