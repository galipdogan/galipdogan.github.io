export type ContentKind = 'blog' | 'project';

export interface ContentPayload {
  type: ContentKind;
  title: string;
  slug: string;
  description: string;
  tagsRaw: string;
  dateStr: string;
  bodyText: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

const TR_MAP: Record<string, string> = {
  ç: 'c', ğ: 'g', ı: 'i', İ: 'i', ö: 'o', ş: 's', ü: 'u',
  Ç: 'c', Ğ: 'g', Ö: 'o', Ş: 's', Ü: 'u',
};

export function slugify(text: string): string {
  return text
    .replace(/[çğışüÇĞİÖŞÜ]/g, (ch) => TR_MAP[ch] || ch)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function escapeYaml(str: string): string {
  return str.replace(/"/g, '\\"');
}

export function formatTagsYaml(tagsRaw: string): string {
  return tagsRaw
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => `"${escapeYaml(t)}"`)
    .join(', ');
}

export function getContentFilePath(type: ContentKind, slug: string): string {
  return type === 'blog'
    ? `src/content/blog/${slug}.md`
    : `src/content/projects/${slug}.md`;
}

export function buildMarkdownDocument(payload: ContentPayload): string {
  const titleEsc = escapeYaml(payload.title.trim());
  const descEsc = escapeYaml(payload.description.trim());
  const tagsYaml = formatTagsYaml(payload.tagsRaw);
  const body = payload.bodyText.trim();

  if (payload.type === 'blog') {
    return [
      '---',
      `title: "${titleEsc}"`,
      `description: "${descEsc}"`,
      `pubDate: ${payload.dateStr}`,
      `tags: [${tagsYaml}]`,
      'draft: false',
      '---',
      '',
      body,
      '',
    ].join('\n');
  }

  return [
    '---',
    `title: "${titleEsc}"`,
    `description: "${descEsc}"`,
    `tags: [${tagsYaml}]`,
    `githubUrl: "${escapeYaml((payload.githubUrl || '').trim())}"`,
    `liveUrl: "${escapeYaml((payload.liveUrl || '').trim())}"`,
    `featured: ${Boolean(payload.featured)}`,
    `date: ${payload.dateStr}`,
    '---',
    '',
    body,
    '',
  ].join('\n');
}

export function encodeBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

export function decodeBase64Utf8(b64: string): string {
  const clean = b64.replace(/\n/g, '');
  const bin = atob(clean);
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}