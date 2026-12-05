"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Bot, RefreshCw } from "lucide-react";

export interface VoiceOrbProps {
  size?: "desktop" | "mobile";
  lang?: "en" | "sw";
  onTranscript?: (text: string) => void;
  onAnswer?: (text: string) => void;
}

type OrbState = "idle" | "listening" | "thinking" | "answering";

const STATE_LABEL: Record<OrbState, string> = {
  idle: "Ask the ClimateOS assistant",
  listening: "Listening. Speak now.",
  thinking: "Thinking about your question.",
  answering: "Answering.",
};

export function VoiceOrb({
  size = "desktop",
  lang = "en",
  onTranscript,
  onAnswer,
}: VoiceOrbProps) {
  const [state, setState] = useState<OrbState>("idle");
  const [transcript, setTranscript] = useState("");
  const [answer, setAnswer] = useState("");
  const [note, setNote] = useState("");
  const recognitionRef = useRef<any>(null);

  const mobile = size === "mobile";
  const language = lang === "sw" ? "Kiswahili" : "English";

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop?.();
      } catch {
        /* ignore */
      }
    };
  }, []);

  const stop = () => {
    try {
      recognitionRef.current?.stop?.();
    } catch {
      /* ignore */
    }
    setState("idle");
  };

  const start = () => {
    if (state === "listening") {
      stop();
      return;
    }

    setTranscript("");
    setAnswer("");
    setNote("");

    const w = window as any;
    const Recognition = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!Recognition) {
      setState("answering");
      setAnswer(
        "Voice is not available in this browser. Type your question with Ctrl + K, or tap a card action.",
      );
      return;
    }

    try {
      const rec = new Recognition();
      recognitionRef.current = rec;
      rec.lang = lang === "sw" ? "sw-KE" : "en-US";
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      rec.onstart = () => setState("listening");
      rec.onresult = (event: any) => {
        let interim = "";
        let final = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          if (result.isFinal) final += result[0].transcript;
          else interim += result[0].transcript;
        }
        if (interim) setTranscript(interim);
        if (final) {
          setTranscript(final);
          setState("thinking");
          onTranscript?.(final);
          try {
            rec.stop();
          } catch {
            /* ignore */
          }
          window.setTimeout(() => {
            const reply =
              lang === "sw"
                ? "Nimekusikia. Angalia kadi zilizo karibu nawe kwa hatua inayofuata."
                : "I heard you. Check the cards beside you for the next step.";
            setAnswer(reply);
            setState("answering");
            onAnswer?.(reply);
          }, 900);
        }
      };
      rec.onerror = (event: any) => {
        setState("idle");
        if (event?.error === "not-allowed" || event?.error === "service-not-allowed") {
          setNote("Microphone permission was blocked. Allow it in your browser settings.");
        }
      };
      rec.onend = () => {
        setState((current) => (current === "listening" ? "idle" : current));
      };
      rec.start();
    } catch {
      setState("idle");
      setNote("Could not start the microphone. You can type instead with Ctrl + K.");
    }
  };

  return (
    <div className="relative inline-flex flex-col items-center">
      <button
        type="button"
        className={`voice-orb ${mobile ? "hero" : "desktop"} ${
          state !== "idle" ? state : ""
        }`}
        aria-label={`${STATE_LABEL[state]} (${language})`}
        aria-pressed={state === "listening"}
        onClick={start}
      >
        {state === "idle" && (
          <Mic className={mobile ? "h-14 w-14" : "h-5 w-5"} aria-hidden="true" />
        )}
        {state === "listening" && (
          <MicOff className={mobile ? "h-14 w-14" : "h-5 w-5"} aria-hidden="true" />
        )}
        {state === "thinking" && (
          <RefreshCw
            className={`${mobile ? "h-14 w-14" : "h-5 w-5"} animate-spin`}
            aria-hidden="true"
          />
        )}
        {state === "answering" && (
          <Bot className={mobile ? "h-14 w-14" : "h-5 w-5"} aria-hidden="true" />
        )}
      </button>

      {mobile && (
        <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
          {state === "listening" ? "Listening…" : "Tap to speak"}
        </span>
      )}

      <div aria-live="polite" className="sr-only">
        {state === "listening" ? "Listening" : ""}
        {transcript ? ` You said: ${transcript}` : ""}
        {answer ? ` Answer: ${answer}` : ""}
      </div>

      {(transcript || answer || note) && (
        <div className="absolute bottom-[calc(100%+10px)] left-1/2 z-50 w-64 -translate-x-1/2 rounded-2xl border border-white/25 bg-[#140C26]/95 p-3 text-xs text-white shadow-xl">
          {transcript && (
            <p className="mb-1">
              <span className="text-[#FFD58A]">You:</span> {transcript}
            </p>
          )}
          {answer && (
            <p>
              <span className="text-[#FFD58A]">ClimateOS:</span> {answer}
            </p>
          )}
          {note && <p className="text-white/80">{note}</p>}
        </div>
      )}
    </div>
  );
}
