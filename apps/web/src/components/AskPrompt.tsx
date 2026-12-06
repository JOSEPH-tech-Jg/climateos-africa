"use client";

import { useEffect, useRef, useState } from "react";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

const FALLBACK_ANSWERS: Array<{ match: RegExp; answer: string }> = [
  {
    match: /rain|mvua|weather|forecast/i,
    answer:
      "Open ClimatePulse for the live five-day forecast for your county. If soil moisture is below 35%, irrigate early in the morning and mulch.",
  },
  {
    match: /loan|mkopo|money|finance|kes/i,
    answer:
      "ClimateFinance lists the loans and terms available to your farm. Sign in to see your own applications and repayment schedule.",
  },
  {
    match: /maize|mahindi|crop|plant/i,
    answer:
      "For maize, plant in the first week after steady rain starts. Keep the field weed-free and delay fertilizer until the soil is moist.",
  },
  {
    match: /insurance|bima|cover|claim/i,
    answer:
      "ClimateInsurance shows your active cover and claims. Sign in to view policy dates, premiums and payout status.",
  },
  {
    match: /cow|livestock|herd|mifugo/i,
    answer:
      "ClimateLivestock tracks herd health and vaccination reminders. Sign in to see your animals and book a vet.",
  },
];

/**
 * Keyboard-first text prompt (Ctrl/Cmd + K) for the ClimateAI assistant.
 * Voice is always available from the orb; this is the low-bandwidth fallback.
 */
export function AskPrompt({
  open,
  onClose,
  county = "Nairobi",
  crop = "Maize",
}: {
  open: boolean;
  onClose: () => void;
  county?: string;
  crop?: string;
}) {
  const { user } = useAuth();
  const { t, lang } = useI18n();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const id = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(id);
    };
  }, [open, onClose]);

  if (!open) return null;

  const fallback = (value: string) => {
    const hit = FALLBACK_ANSWERS.find((entry) => entry.match.test(value));
    return (
      hit?.answer ??
      "I can help with rain, crops, livestock, loans, insurance, markets and carbon. Try asking about rain or your loan."
    );
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const value = question.trim();
    if (!value || busy) return;
    setBusy(true);
    setError("");
    setAnswer("");

    if (!user) {
      setAnswer(fallback(value));
      setBusy(false);
      return;
    }

    try {
      const result = await api.post<{ answer: string }>("/integrations/ai/advise", {
        question: value,
        county,
        crop,
        lang,
      });
      setAnswer(result.answer);
    } catch (caught) {
      setError(errorMessage(caught));
      setAnswer(fallback(value));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[170] flex items-start justify-center bg-[#0A0616]/80 p-4 pt-24 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={t("ask.title")}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="glass-card w-full max-w-xl !p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">{t("ask.title")}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 place-items-center rounded-lg text-white hover:bg-white/10"
            aria-label={t("nav.close")}
          >
            ✕
          </button>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label
            htmlFor="ask-input"
            className="text-xs font-semibold uppercase tracking-wider text-[#FFD58A]"
          >
            {t("ask.question")}
          </label>
          <input
            id="ask-input"
            ref={inputRef}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={t("ask.placeholder")}
            className="min-h-[48px] w-full rounded-full border border-white/25 bg-white/10 px-4 text-sm text-white placeholder:text-white/50"
            aria-busy={busy}
          />
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" className="pill-btn primary" disabled={busy || !question.trim()}>
              {busy ? t("ask.thinking") : t("ask.ask")}
            </button>
            <span className="text-[11px] text-white/60">{t("ask.hint")}</span>
          </div>
        </form>
        {!user && (
          <p className="mt-3 text-xs text-white/60">
            {t("ask.signInHint")}{" "}
            <a href="/login" className="text-[#FFE2A8] underline">
              {t("auth.signIn")}
            </a>
          </p>
        )}
        {answer && (
          <p
            className="mt-4 rounded-2xl border border-white/20 bg-white/5 p-3 text-sm leading-relaxed text-white"
            role="status"
          >
            {answer}
          </p>
        )}
        {error && (
          <p className="mt-2 text-xs text-amber-100" role="alert">
            {t("ask.answerError")} <span className="text-white/50">({error})</span>
          </p>
        )}
      </div>
    </div>
  );
}
