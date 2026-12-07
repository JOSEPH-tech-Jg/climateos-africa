"use client";

import { useState } from "react";
import { CopilotAgent } from "./agent";
import { CopilotChat } from "./chat";
import { CopilotSimulator } from "./simulator";
import { CopilotVoice } from "./voice";

const TABS = [
  { id: "chat", label: "Chat" },
  { id: "voice", label: "Voice" },
  { id: "agent", label: "Agents" },
  { id: "simulator", label: "Simulator" },
] as const;

type Tab = (typeof TABS)[number]["id"];

export default function CopilotPage() {
  const [tab, setTab] = useState<Tab>("chat");

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">ClimateOS AI Copilot</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
          One assistant for climate, farm, finance and markets.
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-white/60">
          The copilot grounds answers in live county weather and the tenant&apos;s own records. Voice
          works in the browser; agents show the domain checks behind a recommendation.
        </p>
      </header>

      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Copilot modes">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`pill-btn ${tab === item.id ? "primary" : ""}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "chat" && <CopilotChat />}
      {tab === "voice" && <CopilotVoice />}
      {tab === "agent" && <CopilotAgent />}
      {tab === "simulator" && <CopilotSimulator />}
    </main>
  );
}
