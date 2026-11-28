const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const TURKISH_CHARS: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
  Ç: "c",
  Ğ: "g",
  İ: "i",
  I: "i",
  Ö: "o",
  Ş: "s",
  Ü: "u",
};

export class Slug {
  private constructor(readonly value: string) {}

  static create(raw: string): Slug {
    const value = raw.trim().toLowerCase();
    if (!SLUG_PATTERN.test(value)) {
      throw new Error("Slug must contain only lowercase letters, numbers, and hyphens.");
    }
    return new Slug(value);
  }

  static fromTitle(title: string): Slug {
    const folded = Array.from(title.trim())
      .map((char) => TURKISH_CHARS[char] ?? char)
      .join("")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    return Slug.create(folded);
  }
}
