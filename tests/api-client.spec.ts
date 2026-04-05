import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

describe('api-client', () => {
  const apiDir = resolve(__dirname, '../lib/api');

  it('auth.ts exports getAuthHeaders with SSR guard', () => {
    const authPath = resolve(apiDir, 'auth.ts');
    expect(existsSync(authPath)).toBe(true);
    const auth = readFileSync(authPath, 'utf-8');
    expect(auth).toContain('mg_token');
    expect(auth).toContain("typeof window === 'undefined'");
    expect(auth).toContain('getAuthHeaders');
  });

  it('client.ts exports request function with auth support', () => {
    const clientPath = resolve(apiDir, 'client.ts');
    expect(existsSync(clientPath)).toBe(true);
    const client = readFileSync(clientPath, 'utf-8');
    expect(client).toContain('export async function request');
    expect(client).toContain('NEXT_PUBLIC_API_URL');
  });

  it('endpoint modules exist for agents, memory, queues', () => {
    expect(existsSync(resolve(apiDir, 'agents.ts'))).toBe(true);
    expect(existsSync(resolve(apiDir, 'memory.ts'))).toBe(true);
    expect(existsSync(resolve(apiDir, 'queues.ts'))).toBe(true);
  });

  it('types.ts exports core interfaces', () => {
    const typesPath = resolve(apiDir, 'types.ts');
    expect(existsSync(typesPath)).toBe(true);
    const types = readFileSync(typesPath, 'utf-8');
    expect(types).toContain('export interface MemoryEntry');
  });
});
