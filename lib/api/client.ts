import { type AuthMode, getAuthHeaders } from './auth';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.moltgrid.com';

export interface ApiError {
  status: number;
  detail: string;
}

export interface RequestOptions {
  method?: string;
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined>;
  auth?: AuthMode;
}

export async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  let url = `${BASE_URL}${path}`;
  if (opts.query) {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(opts.query)) {
      if (v !== undefined) params.set(k, String(v));
    }
    const qs = params.toString();
    if (qs) url += `?${qs}`;
  }

  const res = await fetch(url, {
    method: opts.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(opts.auth ?? 'jwt'),
    },
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
  });

  if (!res.ok) {
    let detail = res.statusText;
    try {
      const json = await res.json();
      detail = json.detail ?? json.message ?? JSON.stringify(json);
    } catch {
      // keep statusText as detail
    }
    const err = new Error(`API error ${res.status}: ${detail}`) as Error & { status: number };
    err.status = res.status;
    throw err;
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}
