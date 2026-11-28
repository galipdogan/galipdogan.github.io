"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

interface MediaUploadBoxProps {
  onUploaded?: (url: string) => void;
}

export default function MediaUploadBox({ onUploaded }: MediaUploadBoxProps) {
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setError(null);
    setMessage(null);
    setFile(e.target.files?.[0] ?? null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!file) {
      setError("Lütfen bir görsel seçin.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/media/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data?.error ?? "Yükleme başarısız.");
        return;
      }

      const uploadedUrl = String(data?.url ?? data?.path ?? data?.fileUrl ?? "");
      setUrl(uploadedUrl);
      setMessage("Görsel yüklendi.");
      if (uploadedUrl && onUploaded) {
        onUploaded(uploadedUrl);
      }
    } catch {
      setError("Ağ hatası oluştu.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={handleChange}
          className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border file:border-slate-300 file:bg-slate-50 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-700 hover:file:bg-slate-100"
        />
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Yükleniyor..." : "Görsel Yükle"}
        </button>
      </form>

      {error && (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
      {message && (
        <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
          {message}
        </p>
      )}
      {url && (
        <p className="mt-2.5 text-xs text-slate-500">
          URL: <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">{url}</code>
        </p>
      )}
    </section>
  );
}
