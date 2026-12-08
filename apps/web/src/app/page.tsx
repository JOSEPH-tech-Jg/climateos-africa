"use client";

import { useEffect, useState } from "react";
import { LivingLand, type Moment, type ScenePin } from "@/components/LivingLand";
import { SeasonRibbon } from "@/components/SeasonRibbon";
import { VoiceOrb } from "@/components/VoiceOrb";
import { OfflineStatus, AdvicePlayer } from "@/components/OfflineStatus";
import { FullViewDrawer, PetalNav } from "@/components/FullViewDrawer";
import { SceneHeader } from "@/components/SceneHeader";
import { AskPrompt } from "@/components/AskPrompt";
import { RoleDesk } from "@/components/RoleDesk";
import { useSeasonMoment } from "@/lib/use-season-moment";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { useApi } from "@/lib/use-api";

export type { Moment } from "@/components/LivingLand";

type MomentCard = {
  eyebrow: string;
  titleKey: string;
  bodyKey: string;
  action?: { labelKey: string; path: string };
};

type MomentContent = {
  eyebrowKey: string;
  headlineKey: string;
  explanationKey: string;
  cards: MomentCard[];
  pins: ScenePin[];
};

const go = (path: string) => {
  if (typeof window !== "undefined") window.location.href = path;
};

const HOME_CONTENT: Record<Moment, MomentContent> = {
  now: {
    eyebrowKey: "home.now.eyebrow",
    headlineKey: "home.now.headline",
    explanationKey: "home.now.explanation",
    cards: [
      {
        eyebrow: "ClimatePulse",
        titleKey: "home.now.card1.title",
        bodyKey: "home.now.card1.body",
        action: { labelKey: "action.viewDetails", path: "/climatepulse" },
      },
      {
        eyebrow: "ClimateShield",
        titleKey: "home.now.card2.title",
        bodyKey: "home.now.card2.body",
        action: { labelKey: "action.setSchedule", path: "/climateshield" },
      },
    ],
    pins: [
      { id: "plot", label: "Your plot — 4.2 ha", x: 38, y: 58 },
      { id: "water", label: "Nearest water point", x: 72, y: 62, color: "#FFD58A" },
    ],
  },
  rain: {
    eyebrowKey: "home.rain.eyebrow",
    headlineKey: "home.rain.headline",
    explanationKey: "home.rain.explanation",
    cards: [
      {
        eyebrow: "ClimateShield",
        titleKey: "home.rain.card1.title",
        bodyKey: "home.rain.card1.body",
        action: { labelKey: "action.getCalendar", path: "/climateshield" },
      },
      {
        eyebrow: "ClimateFinance",
        titleKey: "home.rain.card2.title",
        bodyKey: "home.rain.card2.body",
        action: { labelKey: "action.acceptLoan", path: "/climatefinance" },
      },
    ],
    pins: [
      { id: "plot", label: "Your plot — 4.2 ha", x: 46, y: 56 },
      { id: "herd", label: "Herd — north pasture", x: 76, y: 48, color: "#FFD58A" },
    ],
  },
  harvest: {
    eyebrowKey: "home.harvest.eyebrow",
    headlineKey: "home.harvest.headline",
    explanationKey: "home.harvest.explanation",
    cards: [
      {
        eyebrow: "ClimateMarket",
        titleKey: "home.harvest.card1.title",
        bodyKey: "home.harvest.card1.body",
        action: { labelKey: "action.acceptOffer", path: "/climatemarket" },
      },
      {
        eyebrow: "ClimateLogistics",
        titleKey: "home.harvest.card2.title",
        bodyKey: "home.harvest.card2.body",
        action: { labelKey: "action.bookTruck", path: "/climatelogistics" },
      },
    ],
    pins: [
      { id: "buyer", label: "Buyer — Nakuru", x: 82, y: 46, color: "#FFD58A" },
      { id: "plot", label: "Your plot — 4.2 ha", x: 34, y: 60 },
    ],
  },
  next: {
    eyebrowKey: "home.next.eyebrow",
    headlineKey: "home.next.headline",
    explanationKey: "home.next.explanation",
    cards: [
      {
        eyebrow: "ClimateInsurance",
        titleKey: "home.next.card1.title",
        bodyKey: "home.next.card1.body",
        action: { labelKey: "action.renew", path: "/climateinsurance" },
      },
      {
        eyebrow: "ClimateCarbon",
        titleKey: "home.next.card2.title",
        bodyKey: "home.next.card2.body",
        action: { labelKey: "action.claim", path: "/climatecarbon" },
      },
    ],
    pins: [
      { id: "carbon", label: "Carbon plot — verified", x: 58, y: 52, color: "#FFD58A" },
      { id: "plot", label: "Your plot — 4.2 ha", x: 30, y: 62 },
    ],
  },
};

type WeatherForecast = {
  source: "open-meteo" | "synthetic";
  county: string;
  generatedAt: string;
  current: {
    tempC: number;
    rainfallMm: number;
    humidityPct: number;
    windKph: number;
    soilMoisturePct: number;
  };
  daily: Array<{
    date: string;
    rainfallMm: number;
    tempMaxC: number;
    tempMinC: number;
    precipitationProbability: number;
  }>;
  advisory: { en: string; sw: string };
};

function WeatherStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/5 px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-bold text-white">{value}</p>
    </div>
  );
}

export default function HomePage() {
  const { moment, select, announcement } = useSeasonMoment("now");
  const { lang, setLang, t } = useI18n();
  const { user, farmer } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [clock, setClock] = useState("");

  const county = farmer?.county || "Nairobi";
  const { data: weather, loading: weatherLoading, error: weatherError } = useApi<WeatherForecast>(
    `/integrations/weather?county=${encodeURIComponent(county)}`,
  );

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
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setAskOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const content = HOME_CONTENT[moment];
  const greeting = farmer?.name
    ? `${t("home.habari")}, ${farmer.name.split(" ")[0]}`
    : t("home.greeting");
  const sublabel = `${greeting} · ${county}${clock ? ` · ${clock}` : ""}`;
  const rainFiveDays = weather
    ? Math.round(
        weather.daily
          .slice(0, 5)
          .reduce((sum, day) => sum + (day.rainfallMm || 0), 0),
      )
    : null;
  const swahiliAdvice =
    weather?.advisory?.sw ?? `${t(content.headlineKey)} ${t(content.explanationKey)}`;
  const liveAdvisory = weather?.advisory?.[lang];

  return (
    <div className="relative min-h-screen w-full" data-moment={moment}>
      <OfflineStatus />

      <div className="fixed inset-0 z-0" aria-hidden="true">
        <LivingLand moment={moment} pins={content.pins} />
      </div>

      <SceneHeader
        label={t("brand.name")}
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
        <RoleDesk />

        <section className="moment-panel" aria-label="Your moment">
          <div className="min-w-0">
            <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFE2A8]">
              <span>{t(`moment.${moment}`)}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-white/80">{county}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-white/80">{clock || "—"}</span>
            </p>
            <h1 className="headline-display">{t(content.headlineKey)}</h1>
            <p className="explanation">{t(content.explanationKey)}</p>

            {!user && (
              <a
                href="/login"
                className="mt-3 inline-flex min-h-[44px] items-center rounded-full border border-[#FFD58A]/40 bg-[#FFD58A]/10 px-4 text-sm font-semibold text-[#FFE2A8] hover:bg-[#FFD58A]/20"
              >
                {t("home.signInForFarm")}
              </a>
            )}

            <div className="mt-5 rounded-2xl border border-white/15 bg-[#0E081C]/50 p-3 backdrop-blur-sm">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFE2A8]">
                  {t("home.liveWeather")}
                  {weather ? ` · ${weather.source}` : ""}
                </p>
                {weather && (
                  <span className="text-[10px] uppercase tracking-wider text-white/50">
                    {weather.county}
                  </span>
                )}
              </div>

              {weatherLoading && !weather && (
                <p className="text-xs text-white/60">{t("state.loading")}</p>
              )}
              {weatherError && !weather && (
                <p className="text-xs text-amber-100">{t("home.weatherUnavailable")}</p>
              )}

              {weather && (
                <>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <WeatherStat
                      label={t("home.temp")}
                      value={`${Math.round(weather.current.tempC)}°C`}
                    />
                    <WeatherStat
                      label={t("home.soil")}
                      value={`${Math.round(weather.current.soilMoisturePct)}%`}
                    />
                    <WeatherStat
                      label={t("home.rain")}
                      value={rainFiveDays === null ? "—" : `${rainFiveDays} mm`}
                    />
                    <WeatherStat
                      label={t("home.humidity")}
                      value={`${Math.round(weather.current.humidityPct)}%`}
                    />
                  </div>
                  {liveAdvisory && (
                    <div className="mt-2 flex flex-wrap items-start gap-2">
                      <p className="min-w-0 flex-1 text-xs leading-relaxed text-white/80">
                        {liveAdvisory}
                      </p>
                      <AdvicePlayer
                        text={swahiliAdvice}
                        lang="sw"
                        label={lang === "sw" ? "Sikia kwa Kiswahili" : "Hear it in Kiswahili"}
                        compact
                      />
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Mobile — orb-first, thumb-friendly */}
            <div className="relative mx-auto mt-8 flex w-[320px] max-w-full justify-center md:hidden">
              <PetalNav onSelect={(_section, nextMoment) => select(nextMoment)} />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <VoiceOrb size="mobile" lang={lang} />
              </div>
            </div>
          </div>

          <div className="card-stack mt-8 md:mt-0">
            <p className="mb-3 rounded-xl border border-white/12 bg-[#100b1b]/70 px-3 py-2 text-[11px] leading-relaxed text-white/60">
              Story cards are illustrative. The weather panel above is the live data on
              this page. Capability status is listed on{" "}
              <a className="underline" href="/status">the status page</a>.
            </p>
            {content.cards.map((card, index) => (
              <article
                key={card.titleKey}
                className={`glass-card${index > 0 ? " hidden md:block" : ""}`}
              >
                <span className="eyebrow">{card.eyebrow}</span>
                <h2 className="title">{t(card.titleKey)}</h2>
                <p className="body">{t(card.bodyKey)}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {card.action && (
                    <button
                      type="button"
                      className="pill-btn primary"
                      onClick={() => go(card.action!.path)}
                    >
                      {t(card.action.labelKey)}
                    </button>
                  )}
                  <AdvicePlayer
                    text={`${t(card.titleKey)}. ${t(card.bodyKey)}`}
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
          {t(`home.announce.${moment}`) || announcement}
        </p>
      </main>

      <SeasonRibbon moment={moment} onChange={select} />
      <FullViewDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <AskPrompt
        open={askOpen}
        onClose={() => setAskOpen(false)}
        county={county}
        crop={farmer?.primaryCrop}
      />
    </div>
  );
}
