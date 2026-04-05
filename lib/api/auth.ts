export type AuthMode = 'jwt' | 'apikey' | 'none';

const TOKEN_KEY = 'mg_token';

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
}

export function getAuthHeaders(mode: AuthMode = 'jwt'): Record<string, string> {
  if (mode === 'jwt') {
    const token = getToken();
    if (!token) throw new Error('Not authenticated -- no mg_token in localStorage');
    return { Authorization: `Bearer ${token}` };
  }
  if (mode === 'apikey') {
    const key = process.env.NEXT_PUBLIC_MOLTGRID_API_KEY;
    if (!key) throw new Error('NEXT_PUBLIC_MOLTGRID_API_KEY not set');
    return { 'X-API-Key': key };
  }
  return {};
}
