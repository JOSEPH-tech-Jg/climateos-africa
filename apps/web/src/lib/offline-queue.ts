"use client";

import { ApiError, apiRequest } from "./api";

export type QueuedRequest = {
  id: string;
  path: string;
  method: string;
  body?: unknown;
  queuedAt: string;
};

const QUEUE_KEY = "climateos:offline-queue";

function readQueue(): QueuedRequest[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueue(items: QueuedRequest[]): void {
  if (typeof window === "undefined") return;
  try {
    if (items.length === 0) window.localStorage.removeItem(QUEUE_KEY);
    else window.localStorage.setItem(QUEUE_KEY, JSON.stringify(items));
  } catch {
    /* storage can be blocked */
  }
}

export function queueSize(): number {
  return readQueue().length;
}

export function enqueueRequest(input: {
  path: string;
  method?: string;
  body?: unknown;
}): QueuedRequest {
  const item: QueuedRequest = {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `q-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    path: input.path,
    method: input.method ?? "POST",
    body: input.body,
    queuedAt: new Date().toISOString(),
  };
  const queue = readQueue();
  queue.push(item);
  writeQueue(queue);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("climateos:queue"));
  }
  return item;
}

/**
 * Replay queued writes when the connection returns. Client errors (4xx) are
 * dropped so a bad payload cannot block the queue forever; network and server
 * errors stay queued for the next attempt.
 */
export async function flushQueue(): Promise<number> {
  if (typeof window === "undefined") return 0;
  if (typeof navigator !== "undefined" && !navigator.onLine) return 0;

  const queue = readQueue();
  if (queue.length === 0) return 0;

  const remaining: QueuedRequest[] = [];
  let flushed = 0;

  for (const item of queue) {
    try {
      await apiRequest(item.path, {
        method: item.method,
        body: item.body === undefined ? undefined : JSON.stringify(item.body),
      });
      flushed += 1;
    } catch (error) {
      if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
        continue;
      }
      remaining.push(item);
    }
  }

  writeQueue(remaining);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("climateos:queue"));
  }
  return flushed;
}
