"use client";

import { useEffect, useRef, useState } from "react";

const ANSWERS: Array<{ match: RegExp; answer: string }> = [
  {
    match: /rain|mvua|weather|forecast/i,
    answer:
      "Rain is expected in about two weeks — roughly 45 mm over five days. Prepare your field now and plant in the first week after it starts.",
  },
  {
    match: /loan|mkopo|money|finance|kes/i,
    answer:
      "You have a KES 25,000 input loan pre-approved at 9.5% for six months. Accept it before the planting window opens.",
  },
  {
    match: /maize|mahindi|crop|plant/i,
    answer:
      "Plant maize and beans in the first week after the rain starts. Water in the early morning and watch for heat stress.",
  },
  {
    match: /insurance|bima|cover|claim/i,
    answer:
      "Your drought cover runs until 15 December. A KES 45,000 payout is approved and will reach M-Pesa within two hours.",
  },
  {
    match: /cow|livestock|herd|mifugo/i,
    answer:
      "Bessie's rabies booster is due. Book a vet this week and move the herd to the north pasture after vaccination.",
  },
];

/**
 * Keyboard-first text prompt (Ctrl/Cmd + K) for the ClimateAI assistant.
 * Voice is always available from the orb; this is the low-bandwidth fallback.
 */
export function AskPrompt({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const id = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(id);
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if (!q) return;
    const hit = ANSWERS.find((entry) => entry.match.test(q));
    setAnswer(
      hit
        ? hit.answer
        : "I can help with rain, crops, livestock, loans, insurance, markets and carbon. Try asking about rain or your loan.",
    );
  };

  return (
    <div
      className="fixed inset-0 z-[170] flex items-start justify-center bg-[#0A0616]/80 p-4 pt-24 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Ask ClimateAI"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-card w-full max-w-xl !p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">Ask ClimateAI</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white hover:bg-white/10"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label htmlFor="ask-input" className="text-xs font-semibold uppercase tracking-wider text-[#FFD58A]">
            Your question
          </label>
          <input
            id="ask-input"
            ref={inputRef}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. When will it rain?"
            className="min-h-[48px] w-full rounded-full border border-white/25 bg-white/10 px-4 text-sm text-white placeholder:text-white/50"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" className="pill-btn primary">
              Ask
            </button>
            <span className="text-[11px] text-white/60">
              English or Kiswahili · Esc to close
            </span>
          </div>
        </form>
        {answer && (
          <p className="mt-4 rounded-2xl border border-white/20 bg-white/5 p-3 text-sm leading-relaxed text-white" role="status">
            {answer}
          </p>
        )}
      </div>
    </div>
  );
}
