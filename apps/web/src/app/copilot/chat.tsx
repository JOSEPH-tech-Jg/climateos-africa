"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

type Message = { role: "user" | "assistant"; text: string };

const STARTERS = [
  "Will it rain in Nakuru this week?",
  "Should I plant maize now or wait?",
  "What does my loan application need?",
  "How do I protect my harvest from pests?",
];

export function CopilotChat({ county = "Nakuru", crop = "Maize" }: { county?: string; crop?: string }) {
  const { user } = useAuth();
  const { t, lang } = useI18n();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Habari. Ask me about weather, planting, livestock, finance, insurance, markets or carbon.",
    },
  ]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = async (text: string) => {
    const value = text.trim();
    if (!value) return;
    setMessages((current) => [...current, { role: "user", text: value }]);
    setQuestion("");
    setBusy(true);
    setError(null);
    try {
      const result = await api.post<{ answer: string }>("/integrations/ai/advise", {
        question: value,
        county,
        crop,
        lang,
      });
      setMessages((current) => [...current, { role: "assistant", text: result.answer }]);
    } catch (caught) {
      setError(errorMessage(caught));
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: "I cannot reach the advisory service right now. Check your connection and try again.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Chat copilot</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-3 flex flex-wrap gap-2">
          {STARTERS.map((starter) => (
            <button key={starter} type="button" className="pill-btn" onClick={() => void ask(starter)}>
              {starter}
            </button>
          ))}
        </div>
        <div className="max-h-[320px] space-y-3 overflow-y-auto pr-1" aria-live="polite">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`rounded-2xl border p-3 text-sm ${
                message.role === "user"
                  ? "ml-8 border-white/15 bg-white/10 text-white"
                  : "mr-8 border-[#E9C46A]/30 bg-[#E9C46A]/10 text-white/85"
              }`}
            >
              <p className="mb-1 text-[10px] uppercase tracking-wider text-white/50">
                {message.role === "user" ? user?.fullName ?? "You" : "ClimateOS"}
              </p>
              {message.text}
            </div>
          ))}
        </div>
        {error && (
          <p className="mt-3 rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="alert">
            {error}
          </p>
        )}
        <form
          className="mt-4 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            void ask(question);
          }}
        >
          <input
            className="min-h-[44px] flex-1 rounded-xl border border-white/20 bg-[#0E081C] px-3 text-sm text-white placeholder:text-white/40"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={t("ask.placeholder")}
            aria-label="Ask the copilot"
          />
          <button type="submit" className="pill-btn primary" disabled={busy || !question.trim()}>
            {busy ? "…" : "Ask"}
          </button>
        </form>
      </CardContent>
    </Card>
  );
}
