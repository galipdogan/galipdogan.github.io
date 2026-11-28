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
    <section className="admin-card admin-card--subtle">
      <form onSubmit={handleSubmit} className="admin-form-row">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={handleChange}
        />
        <button
          type="submit"
          className="admin-btn admin-btn--primary"
          disabled={loading}
        >
          {loading ? "Yükleniyor..." : "Görsel Yükle"}
        </button>
      </form>

      {error && <p className="admin-alert admin-alert--error">{error}</p>}
      {message && <p className="admin-alert admin-alert--success">{message}</p>}
      {url && (
        <p className="admin-meta">
          URL: <code>{url}</code>
        </p>
      )}
    </section>
  );
}