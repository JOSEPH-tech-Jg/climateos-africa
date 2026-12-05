"use client";

import { useEffect, useState } from "react";
import { LivingLand, type Moment, type ScenePin } from "@/components/LivingLand";
import { SeasonRibbon } from "@/components/SeasonRibbon";
import { VoiceOrb } from "@/components/VoiceOrb";
import { OfflineStatus, AdvicePlayer } from "@/components/OfflineStatus";
import { FullViewDrawer, PetalNav } from "@/components/FullViewDrawer";
import { SceneHeader } from "@/components/SceneHeader";
import { AskPrompt } from "@/components/AskPrompt";
import { useSeasonMoment } from "@/lib/use-season-moment";

export type { Moment } from "@/components/LivingLand";

type MomentCard = {
  eyebrow: string;
  title: string;
  body: string;
  action?: { label: string; onClick: () => void };
};

type MomentContent = {
  eyebrow: string;
  headline: string;
  explanation: string;
  cards: MomentCard[];
  pins: ScenePin[];
};

const go = (path: string) => {
  if (typeof window !== "undefined") window.location.href = path;
};

const HOME_CONTENT: Record<Moment, MomentContent> = {
  now: {
    eyebrow: "ClimatePulse · Sky",
    headline: "Rain is holding. Your plot is at watch level.",
    explanation:
      "No rain today. Check your irrigation and watch for heat stress on maize.",
    cards: [
      {
        eyebrow: "ClimatePulse",
        title: "Drought watch — Turkana",
        body: "Rainfall is 40% below normal. Act now to protect your crop.",
        action: { label: "View details", onClick: () => go("/climatepulse") },
      },
      {
        eyebrow: "ClimateShield",
        title: "Irrigation advised",
        body: "Soil moisture is low. Water your plot early in the morning.",
        action: { label: "Set schedule", onClick: () => go("/climateshield") },
      },
    ],
    pins: [
      { id: "plot", label: "Your plot — 4.2 ha", x: 38, y: 58 },
      { id: "water", label: "Nearest water point", x: 72, y: 62, color: "#FFD58A" },
    ],
  },
  rain: {
    eyebrow: "ClimatePulse · Forecast",
    headline: "Rain is coming in two weeks.",
    explanation:
      "Prepare your fields now. Expect 45 mm over five days and plant in the first week.",
    cards: [
      {
        eyebrow: "ClimateShield",
        title: "Planting window opens",
        body: "Maize and beans — plant in the first week after the rain starts.",
        action: { label: "Get calendar", onClick: () => go("/climateshield") },
      },
      {
        eyebrow: "ClimateFinance",
        title: "Input loan pre-approved",
        body: "KES 25,000 is ready for seeds and fertilizer.",
        action: { label: "Accept loan", onClick: () => go("/climatefinance") },
      },
    ],
    pins: [
      { id: "plot", label: "Your plot — 4.2 ha", x: 46, y: 56 },
      { id: "herd", label: "Herd — north pasture", x: 76, y: 48, color: "#FFD58A" },
    ],
  },
  harvest: {
    eyebrow: "ClimateMarket · Prices",
    headline: "Buyers are waiting. Maize is KES 85 a kilo.",
    explanation:
      "Three buyers have open orders. Your harvest could sell in ten days.",
    cards: [
      {
        eyebrow: "ClimateMarket",
        title: "Forward contract — maize",
        body: "East Africa Processors wants 5,000 kg at KES 90 per kilo.",
        action: { label: "Accept offer", onClick: () => go("/climatemarket") },
      },
      {
        eyebrow: "ClimateLogistics",
        title: "Cold-chain truck available",
        body: "Book a three-ton truck to move your harvest safely.",
        action: { label: "Book truck", onClick: () => go("/climatelogistics") },
      },
    ],
    pins: [
      { id: "buyer", label: "Buyer — Nakuru", x: 82, y: 46, color: "#FFD58A" },
      { id: "plot", label: "Your plot — 4.2 ha", x: 34, y: 60 },
    ],
  },
  next: {
    eyebrow: "ClimateFinance · Planning",
    headline: "Plan for next season.",
    explanation:
      "Renew insurance, save for inputs, and book carbon verification before March.",
    cards: [
      {
        eyebrow: "ClimateInsurance",
        title: "Policy renewal due",
        body: "Your drought cover ends in 30 days. Renew now to stay protected.",
        action: { label: "Renew", onClick: () => go("/climateinsurance") },
      },
      {
        eyebrow: "ClimateCarbon",
        title: "Credits earned",
        body: "1.2 tonnes of CO₂ verified. KES 18,000 is ready to claim.",
        action: { label: "Claim", onClick: () => go("/climatecarbon") },
      },
    ],
    pins: [
      { id: "carbon", label: "Carbon plot — verified", x: 58, y: 52, color: "#FFD58A" },
      { id: "plot", label: "Your plot — 4.2 ha", x: 30, y: 62 },
    ],
  },
};

type FarmerProfile = { name?: string; county?: string; crop?: string };

export default function HomePage() {
  const { moment, select, announcement, meta } = useSeasonMoment("now");
  const [lang, setLang] = useState<"en" | "sw">("en");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [clock, setClock] = useState("");
  const [farmer, setFarmer] = useState<FarmerProfile | null>(null);

  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    };
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("climateos:farmer");
      if (raw) setFarmer(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAskOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const content = HOME_CONTENT[moment];
  const candidate = farmer?.county || "Nairobi";
  const greeting = farmer?.name
    ? `Habari, ${farmer.name.split(" ")[0]}`
    : "The Living Land";
  const sublabel = `${greeting} · ${candidate}${clock ? ` · ${clock}` : ""}`;

  return (
    <div className="relative min-h-screen w-full" data-moment={moment}>
      <OfflineStatus />

      <div className="fixed inset-0 z-0" aria-hidden="true">
        <LivingLand moment={moment} pins={content.pins} />
      </div>

      <SceneHeader
        label="ClimateOS · Africa"
        sublabel={sublabel}
        lang={lang}
        onLangChange={setLang}
        onMenu={() => setDrawerOpen(true)}
        onAsk={() => setAskOpen(true)}
      />

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-scene px-4 pb-44 pt-24 sm:px-6 md:pt-32"
      >
        <section className="moment-panel" aria-label="Your moment">
          <div className="min-w-0">
            <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFE2A8]">
              <span>{meta.label}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-white/80">{candidate}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-white/80">{clock || "—"}</span>
            </p>
            <h1 className="headline-display">{content.headline}</h1>
            <p className="explanation">{content.explanation}</p>

            {/* Mobile — orb-first, thumb-friendly */}
            <div className="relative mx-auto mt-8 flex w-[320px] max-w-full justify-center md:hidden">
              <PetalNav onSelect={(_section, nextMoment) => select(nextMoment)} />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <VoiceOrb size="mobile" lang={lang} />
              </div>
            </div>
          </div>

          <div className="card-stack mt-8 md:mt-0">
            {content.cards.map((card, index) => (
              <article
                key={card.title}
                className={`glass-card${index > 0 ? " hidden md:block" : ""}`}
              >
                <span className="eyebrow">{card.eyebrow}</span>
                <h2 className="title">{card.title}</h2>
                <p className="body">{card.body}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {card.action && (
                    <button
                      type="button"
                      className="pill-btn primary"
                      onClick={card.action.onClick}
                    >
                      {card.action.label}
                    </button>
                  )}
                  <AdvicePlayer
                    text={`${card.title}. ${card.body}`}
                    lang="sw"
                    label="Hear it in Kiswahili"
                    compact
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </main>

      <SeasonRibbon moment={moment} onChange={select} />
      <FullViewDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <AskPrompt open={askOpen} onClose={() => setAskOpen(false)} />
    </div>
  );
}
