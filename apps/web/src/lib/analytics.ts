"use client";

import { api } from "./api";
import { enqueueRequest } from "./offline-queue";

const CONSENT_KEY = "climateos:consent";
const SESSION_KEY = "climateos:session-id";

export type ConsentValue = "granted" | "essential";

export function getConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(CONSENT_KEY);
  return value === "granted" || value === "essential" ? value : null;
}

export function setConsent(value: ConsentValue): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_KEY, value);
  void api
    .post("/system/consent", {
      kind: "analytics",
      version: "1.0",
      granted: value === "granted",
    })
    .catch(() => undefined);
}

function sessionId(): string {
  if (typeof window === "undefined") return "server";
  let id = window.localStorage.getItem(SESSION_KEY);
  if (!id) {
    id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `s-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    window.localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function track(
  name: string,
  properties: Record<string, unknown> = {},
): void {
  if (typeof window === "undefined") return;
  if (getConsent() !== "granted") return;
  const body = {
    name,
    properties,
    sessionId: sessionId(),
  };
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    enqueueRequest({ path: "/system/analytics/events", body });
    return;
  }
  void api
    .post("/system/analytics/events", body)
    .catch(() => undefined);
}
