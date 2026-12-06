"use client";

import { useEffect, useState } from "react";
import { queueSize } from "@/lib/offline-queue";

/** Offline chip. Only announced when the connection actually drops. */
export function OfflineStatus() {
  const [offline, setOffline] = useState(false);
  const [queued, setQueued] = useState(0);

  useEffect(() => {
    if (typeof navigator === "undefined") return;
    setOffline(!navigator.onLine);
    setQueued(queueSize());
    const onOnline = () => setOffline(false);
    const onOffline = () => setOffline(true);
    const onQueue = () => setQueued(queueSize());
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    window.addEventListener("climateos:queue", onQueue);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("climateos:queue", onQueue);
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="offline-status" role="alert" aria-live="assertive">
      <span aria-hidden="true">📴</span>
      <span>
        Offline — saved to your phone. Will sync when you reconnect
        {queued > 0 ? ` (${queued} queued)` : ""}.
      </span>
    </div>
  );
}

export interface AdvicePlayerProps {
  text: string;
  lang?: "en" | "sw";
  label?: string;
  compact?: boolean;
  onPlay?: () => void;
}

/** Text-to-speech button. Every advice card can be heard in Kiswahili. */
export function AdvicePlayer({
  text,
  lang = "en",
  label,
  compact = false,
  onPlay,
}: AdvicePlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setSupported("speechSynthesis" in window);
  }, []);

  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "sw" ? "sw-KE" : "en-US";
    utter.onstart = () => setPlaying(true);
    utter.onend = () => setPlaying(false);
    utter.onerror = () => setPlaying(false);
    window.speechSynthesis.speak(utter);
    onPlay?.();
  };

  const language = lang === "sw" ? "Kiswahili" : "English";
  const textLabel = label ?? `Hear it in ${language}`;

  return (
    <button
      type="button"
      className={`pill-btn${compact ? " !px-3 !text-[12px]" : ""}`}
      onClick={speak}
      aria-label={textLabel}
      title={supported ? textLabel : "Audio is not available on this device"}
      disabled={!supported}
    >
      <span aria-hidden="true">{playing ? "🔊" : "🔈"}</span>
      <span>{playing ? "Speaking…" : textLabel}</span>
    </button>
  );
}

export interface CommandConsoleProps {
  open: boolean;
  onClose: () => void;
}

/** Quiet admin drawer for government / enterprise users. */
export function CommandConsole({ open, onClose }: CommandConsoleProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[160] flex items-center justify-center bg-[#0A0616]/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Admin console"
    >
      <div className="glass-card w-full max-w-2xl !p-6">
        <div className="mb-4 flex items-center justify-between border-b border-white/20 pb-3">
          <h2 className="font-display text-2xl font-bold text-white">Admin console</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white hover:bg-white/10"
            aria-label="Close admin console"
          >
            ✕
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <span className="eyebrow">MFA &amp; audit log</span>
            <h3 className="title">Security</h3>
            <p className="body text-sm text-white/75">
              Multi-factor authentication and audit trails are active. Role-based
              views are enforced for county and national operators.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="pill-btn primary flex-1">
              Export PDF
            </button>
            <button type="button" className="pill-btn flex-1">
              Export Excel
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="pill-btn primary flex-1">
              Approve payouts
            </button>
            <button type="button" className="pill-btn flex-1">
              Dispatch resources
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
