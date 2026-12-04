import { API_BASE_URL } from '../services/httpClient';

/**
 * Uploaded images are returned as server-relative paths ("/uploads/...").
 */
export function resolveImageUrl(url: string | null): string | null {
  if (!url) return null;
  return url.startsWith('/') ? `${API_BASE_URL}${url}` : url;
}
