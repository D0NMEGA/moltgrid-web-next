import { request } from './client';

export function getStats() {
  return request<{ agents: number; api_calls: number; memory_keys: number; queue_depth: number }>(
    '/v1/stats',
    { auth: 'none' }
  );
}

export function getEvents() {
  return request<unknown[]>('/v1/events');
}

export function heartbeat(status?: string) {
  return request('/v1/agents/heartbeat', { method: 'POST', body: { status } });
}

export function listAgents() {
  return request<unknown[]>('/v1/agents');
}

export function registerAgent(data: { name: string; description?: string }) {
  return request('/v1/agents/register', { method: 'POST', body: data });
}

export function deregisterAgent(agentId: string) {
  return request(`/v1/agents/${encodeURIComponent(agentId)}/deregister`, { method: 'POST' });
}
