const DEFAULT_SITE_URL = 'https://koastalartclub.com';

/**
 * Resolves the canonical production site URL.
 * Intentionally ignores transient preview deployment URLs (e.g. VERCEL_URL)
 * so canonicals, OpenGraph, robots.txt, and sitemap.xml always point to the
 * configured production domain.
 */
export function getSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (raw.startsWith('https://') || raw.startsWith('http://')) {
    try {
      const parsed = new URL(raw);
      return parsed.origin;
    } catch {
      return DEFAULT_SITE_URL;
    }
  }
  return DEFAULT_SITE_URL;
}

/**
 * Validates that a configured external URL uses a safe HTTP(S) scheme.
 */
export function getSafeExternalUrl(rawUrl: string | undefined): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}
