import { decodeBase64Utf8, encodeBase64Utf8 } from './slugAndMarkdown';

export const TOKEN_STORAGE_KEY = 'galipdogan_gh_pat';

export interface RepoConfig {
  owner: string;
  repo: string;
  branch: string;
  token: string;
}

export interface RepoEntry {
  name: string;
  path: string;
  sha: string;
}

export interface FileWithContent {
  path: string;
  sha: string;
  content: string;
}

export function getSavedToken(): string {
  return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
}

export function saveToken(token: string): void {
  localStorage.setItem(TOKEN_STORAGE_KEY, token.trim());
}

export function clearSavedToken(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export function readRepoConfigFromDom(): RepoConfig {
  const owner = (document.getElementById('gh-owner') as HTMLInputElement | null)?.value.trim() || 'galipdogan';
  const repo = (document.getElementById('gh-repo') as HTMLInputElement | null)?.value.trim() || 'galipdogan.github.io';
  const branch = (document.getElementById('gh-branch') as HTMLInputElement | null)?.value.trim() || 'main';
  const inputToken = (document.getElementById('gh-token') as HTMLInputElement | null)?.value.trim() || '';
  const token = inputToken || getSavedToken();

  return { owner, repo, branch, token };
}

function buildContentsUrl(cfg: RepoConfig, filePath: string, query = ''): string {
  const encodedPath = filePath
    .split('/')
    .filter(Boolean)
    .map(encodeURIComponent)
    .join('/');
  return `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${encodedPath}${query}`;
}

async function ghFetch(cfg: RepoConfig, url: string, init: RequestInit = {}): Promise<Response> {
  if (!cfg.token) {
    throw new Error('Lütfen önce GitHub Personal Access Token girin.');
  }

  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers || {}),
    },
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.message || `HTTP ${res.status}`);
  }

  return res;
}

export async function listMarkdownFiles(cfg: RepoConfig, folderPath: string): Promise<RepoEntry[]> {
  const url = buildContentsUrl(cfg, folderPath, `?ref=${encodeURIComponent(cfg.branch)}`);
  const res = await ghFetch(cfg, url);
  const data = await res.json();
  if (!Array.isArray(data)) return [];

  return data
    .filter((item) => item && typeof item.name === 'string' && item.name.endsWith('.md'))
    .map((item) => ({
      name: item.name,
      path: item.path,
      sha: item.sha,
    }));
}

export async function getMarkdownFile(cfg: RepoConfig, filePath: string): Promise<FileWithContent> {
  const url = buildContentsUrl(cfg, filePath, `?ref=${encodeURIComponent(cfg.branch)}`);
  const res = await ghFetch(cfg, url);
  const data = await res.json();

  return {
    path: data.path,
    sha: data.sha,
    content: decodeBase64Utf8(data.content || ''),
  };
}

export async function upsertMarkdownFile(
  cfg: RepoConfig,
  filePath: string,
  markdownText: string,
  commitMessage: string,
): Promise<void> {
  const url = buildContentsUrl(cfg, filePath);
  let sha: string | undefined;

  const checkRes = await fetch(`${url}?ref=${encodeURIComponent(cfg.branch)}`, {
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json',
    },
  });

  if (checkRes.ok) {
    const existing = await checkRes.json();
    sha = existing.sha;
  }

  await ghFetch(cfg, url, {
    method: 'PUT',
    body: JSON.stringify({
      message: commitMessage,
      content: encodeBase64Utf8(markdownText),
      branch: cfg.branch,
      ...(sha ? { sha } : {}),
    }),
  });
}

export async function deleteMarkdownFile(
  cfg: RepoConfig,
  filePath: string,
  sha: string,
  commitMessage: string,
): Promise<void> {
  const url = buildContentsUrl(cfg, filePath);
  await ghFetch(cfg, url, {
    method: 'DELETE',
    body: JSON.stringify({
      message: commitMessage,
      sha,
      branch: cfg.branch,
    }),
  });
}