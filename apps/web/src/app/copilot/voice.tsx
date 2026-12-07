"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VoiceOrb } from "@/components/VoiceOrb";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export function CopilotVoice({ county = "Nakuru", crop = "Maize" }: { county?: string; crop?: string }) {
  const { lang } = useI18n();
  const [transcript, setTranscript] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");

  const handleTranscript = async (text: string) => {
    setTranscript(text);
    setAnswer("");
    setError("");
    try {
      const result = await api.post<{ answer: string }>("/integrations/ai/advise", {
        question: text,
        county,
        crop,
        lang,
      });
      setAnswer(result.answer);
    } catch {
      setError("Voice was transcribed, but the advisory service is unreachable.");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Voice copilot</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-4">
          <VoiceOrb lang={lang} onTranscript={(text) => void handleTranscript(text)} />
          <p className="text-xs text-white/50">
            Speak in English or Kiswahili. The browser handles recognition; the platform supplies
            the advice.
          </p>
        </div>
        {transcript && (
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-sm">
            <p className="text-[10px] uppercase tracking-wider text-white/50">You said</p>
            <p className="mt-1 text-white/85">{transcript}</p>
          </div>
        )}
        {answer && (
          <div className="mt-3 rounded-xl border border-[#E9C46A]/30 bg-[#E9C46A]/10 p-3 text-sm text-white/85">
            <p className="text-[10px] uppercase tracking-wider text-white/50">ClimateOS</p>
            <p className="mt-1">{answer}</p>
          </div>
        )}
        {error && (
          <p className="mt-3 rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="alert">
            {error}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
