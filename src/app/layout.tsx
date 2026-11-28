import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galip Doğan",
  description: "Galip Doğan – Kişisel portföy",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
