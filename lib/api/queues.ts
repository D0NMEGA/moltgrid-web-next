import { request } from './client';

export function enqueue(queue: string, payload: unknown, opts?: { priority?: number }) {
  return request('/v1/queues/enqueue', {
    method: 'POST',
    body: { queue, payload, ...opts },
  });
}

export function dequeue(queue: string) {
  return request('/v1/queues/dequeue', {
    method: 'POST',
    body: { queue },
  });
}

export function listQueues() {
  return request<unknown[]>('/v1/queues');
}

export function getQueueInfo(queue: string) {
  return request<{ queue: string; size: number }>(`/v1/queues/${encodeURIComponent(queue)}`);
}
