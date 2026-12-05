"use client";

import { useCallback, useEffect, useState } from "react";
import { Cloud, Leaf, Wallet, ShieldAlert, Users, Droplets, Menu, Sun, Truck, BarChart3 } from "lucide-react";
import { LivingLand, type Moment, type ScenePin } from "@/components/LivingLand";
import { SeasonRibbon } from "@/components/SeasonRibbon";
import { MomentPanel, type MomentPanelCard } from "@/components/MomentPanel";
import { OfflineStatus } from "@/components/OfflineStatus";
import { FullViewDrawer } from "@/components/FullViewDrawer";
import { SceneHeader } from "@/components/SceneHeader";
import { AskPrompt } from "@/components/AskPrompt";
import { useSeasonMoment } from "@/lib/use-season-moment";

const MODULE_ICONS: Record<string, typeof Sun> = {
  climatepulse: Cloud,
  climateshield: Leaf,
  climatefinance: Wallet,
  climatecarbon: Leaf,
  climatemarket: BarChart3,
  climatelivestock: Users,
  climateinsurance: ShieldAlert,
  climatelogistics: Truck,
  climatewater: Droplets,
  climategov: ShieldAlert,
  climatecommunity: Users,
  climateai: Sun,
};

export type { Moment } from "@/components/LivingLand";

export interface ScenePageLayoutProps {
  moment: Moment;
  eyebrow: string;
  headline: string;
  explanation: string;
  cards: MomentPanelCard[];
  pins: ScenePin[];
  moduleKey: string;
  children?: React.ReactNode;
}

/**
 * Shared shell for the twelve module routes. The scene is fixed behind a
 * normally-scrolling content column, so long tables are never clipped.
 */
export function ScenePageLayout({
  moment: initialMoment,
  eyebrow,
  headline,
  explanation,
  cards,
  pins,
  moduleKey,
  children,
}: ScenePageLayoutProps) {
  const { moment, select, announcement } = useSeasonMoment(initialMoment);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "sw">("en");

  const openAsk = useCallback(() => setAskOpen(true), []);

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

  const ModuleIcon = MODULE_ICONS[moduleKey] || Sun;
  const moduleLabel = moduleKey.replace(/^climate/i, "");

  return (
    <div
      className="relative min-h-screen w-full"
      data-moment={moment}
    >
      <OfflineStatus />

      {/* Fixed living landscape */}
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <LivingLand moment={moment} pins={pins} />
      </div>

      <SceneHeader
        label={`ClimateOS · ${moduleLabel}`}
        sublabel="The Living Land"
        lang={lang}
        onLangChange={setLang}
        onMenu={() => setDrawerOpen(true)}
        onAsk={openAsk}
        showOrb
      />

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-scene px-4 pb-44 pt-28 sm:px-6 md:pt-32"
      >
        <div className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE2A8]">
          <ModuleIcon className="h-4 w-4" aria-hidden="true" />
          <span>
            {moduleLabel} module · {moment === "now" ? "now" : moment === "rain" ? "in 2 weeks" : moment === "harvest" ? "harvest" : "next season"}
          </span>
        </div>

        <MomentPanel
          moment={moment}
          eyebrow={eyebrow}
          headline={headline}
          explanation={explanation}
          cards={cards}
        />

        {children && (
          <section
            className="mt-10 rounded-card border border-white/15 bg-[#0E081C]/60 p-4 backdrop-blur-md sm:p-6"
            aria-label={`${moduleLabel} details`}
          >
            {children}
          </section>
        )}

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
