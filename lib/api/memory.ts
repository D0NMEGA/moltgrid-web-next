import { request } from './client';
import type { MemoryEntry, MemoryListResponse } from './types';

export function getMemory(key: string, namespace?: string) {
  return request<MemoryEntry>(`/v1/memory/${encodeURIComponent(key)}`, {
    query: namespace ? { namespace } : undefined,
  });
}

export function setMemory(
  key: string,
  value: unknown,
  opts?: { namespace?: string; ttl_seconds?: number }
) {
  return request<MemoryEntry>('/v1/memory', {
    method: 'POST',
    body: { key, value, ...opts },
  });
}

export function listMemory(opts?: { namespace?: string; prefix?: string; limit?: number }) {
  return request<MemoryListResponse>('/v1/memory', { query: opts });
}

export function deleteMemory(key: string, namespace?: string) {
  return request<void>(`/v1/memory/${encodeURIComponent(key)}`, {
    method: 'DELETE',
    query: namespace ? { namespace } : undefined,
  });
}
