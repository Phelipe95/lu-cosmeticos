import { ApiError } from './ApiError';
import { credentialsStore } from './credentialsStore';

export const API_BASE_URL: string = import.meta.env.VITE_API_URL ?? '';

type QueryValue = string | number | boolean | null | undefined;

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  query?: Record<string, QueryValue>;
  signal?: AbortSignal;
  authenticated?: boolean;
}

let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const params = new URLSearchParams();
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== false) {
      params.set(key, String(value));
    }
  });
  const queryString = params.toString();
  return `${API_BASE_URL}${path}${queryString ? `?${queryString}` : ''}`;
}

function buildHeaders(body: unknown, authenticated: boolean): Headers {
  const headers = new Headers({ Accept: 'application/json' });
  if (body !== undefined && !(body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  const token = credentialsStore.get();
  if (authenticated && token) {
    headers.set('Authorization', `Basic ${token}`);
  }
  return headers;
}

function serializeBody(body: unknown): BodyInit | undefined {
  if (body === undefined) return undefined;
  return body instanceof FormData ? body : JSON.stringify(body);
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, query, signal, authenticated = false } = options;

  const response = await fetch(buildUrl(path, query), {
    method,
    signal,
    headers: buildHeaders(body, authenticated),
    body: serializeBody(body),
  });

  if (!response.ok) {
    const error = await ApiError.fromResponse(response);
    if (authenticated && error.isUnauthorized) {
      unauthorizedHandler?.();
    }
    throw error;
  }

  return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
}

export const httpClient = {
  get: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) => request<T>(path, options),
  post: <T>(path: string, body?: unknown) => request<T>(path, { method: 'POST', body, authenticated: true }),
  put: <T>(path: string, body: unknown) => request<T>(path, { method: 'PUT', body, authenticated: true }),
  patch: <T>(path: string, body: unknown) => request<T>(path, { method: 'PATCH', body, authenticated: true }),
  delete: (path: string) => request<void>(path, { method: 'DELETE', authenticated: true }),
};
