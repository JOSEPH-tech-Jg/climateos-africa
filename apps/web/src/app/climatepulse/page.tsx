"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CalendarDays,
  Clock3,
  CloudSun,
  Droplets,
  MapPin,
  RefreshCw,
  ThermometerSun,
  Wind,
} from "lucide-react";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";
import { useApi } from "@/lib/use-api";
import { useAuth } from "@/lib/auth";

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

type WorkspaceAlert = {
  id: string;
  severity?: string;
  title?: string;
  message?: string;
  county?: string;
  createdAt?: string;
  issuedAt?: string;
};

const COUNTIES = [
  "Nairobi",
  "Kiambu",
  "Nakuru",
  "Kisumu",
  "Machakos",
  "Meru",
  "Uasin Gishu",
  "Turkana",
  "Tana River",
  "Nanyuki",
];

const formatDate = (date: string, options: Intl.DateTimeFormatOptions) => {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? "Date unavailable"
    : new Intl.DateTimeFormat("en-KE", options).format(parsed);
};

function Metric({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: typeof ThermometerSun;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.075]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">
            {label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-white">
            {value}
          </p>
          <p className="mt-1 text-xs text-white/50">{detail}</p>
        </div>
        <span className="rounded-xl border border-white/10 bg-white/[0.06] p-2 text-[#FFE2A8]">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

function EmptyState({
  title,
  detail,
}: {
  title: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.025] px-5 py-8 text-center">
      <Activity className="mx-auto h-5 w-5 text-white/40" aria-hidden="true" />
      <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-white/55">
        {detail}
      </p>
    </div>
  );
}

export default function ClimatePulsePage() {
  const [moment, setMoment] = useState<Moment>("now");
  const { farmer, user } = useAuth();
  const [county, setCounty] = useState("Nairobi");
  const [countyAdjusted, setCountyAdjusted] = useState(false);
  const weatherPath = `/integrations/weather?county=${encodeURIComponent(county)}`;
  const {
    data: weather,
    loading: weatherLoading,
    error: weatherError,
    reload: reloadWeather,
  } = useApi<WeatherForecast>(weatherPath);
  const {
    data: alerts,
    loading: alertsLoading,
    error: alertsError,
    reload: reloadAlerts,
  } = useApi<WorkspaceAlert[]>(user ? "/climatepulse/alerts" : null);

  useEffect(() => {
    if (!farmer?.county) return;
    const match = COUNTIES.find(
      (item) => item.toLowerCase() === farmer.county.trim().toLowerCase(),
    );
    if (match) setCounty(match);
    else setCountyAdjusted(true);
  }, [farmer?.county]);

  const forecast = useMemo(() => weather?.daily.slice(0, 7) ?? [], [weather]);
  const maxRain = Math.max(1, ...forecast.map((day) => day.rainfallMm));
  const forecastTotal = forecast.reduce((sum, day) => sum + day.rainfallMm, 0);
  const sourceIsLive = weather?.source === "open-meteo";

  const refresh = () => {
    void reloadWeather();
    void reloadAlerts();
  };

  const content = {
    eyebrow: "ClimatePulse · Weather intelligence",
    headline: "See the weather context behind the next decision.",
    explanation:
      "A clear view of current conditions and the forecast for your selected location. Forecasts are guidance—not official hazard warnings.",
    cards: [
      {
        eyebrow: "Forecast",
        title: sourceIsLive ? "Provider forecast available" : "Forecast source is limited",
        body: sourceIsLive
          ? "Weather data is supplied by Open-Meteo. Check the update time and local conditions before acting."
          : "This view may use a synthetic fallback. Treat its values as illustrative, not observed weather.",
        action: {
          label: "Review forecast",
          onClick: () =>
            document
              .getElementById("pulse-forecast")
              ?.scrollIntoView({ behavior: "smooth", block: "start" }),
        },
      },
      {
        eyebrow: "Alerts",
        title: "Workspace alert records",
        body: user
          ? "Review alerts saved in your organization. An empty list does not mean there is no hazard."
          : "Sign in to view alerts saved by your organization. This is separate from official public warnings.",
        action: {
          label: "Review alerts",
          onClick: () =>
            document
              .getElementById("pulse-alerts")
              ?.scrollIntoView({ behavior: "smooth", block: "start" }),
        },
      },
    ],
    pins: [],
  };

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climatepulse"
    >
      <div className="space-y-5">
        <section className="overflow-hidden rounded-[26px] border border-white/12 bg-[#100b1b]/80 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          <div className="relative isolate p-5 sm:p-7">
            <div
              className="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full bg-[#f2b756]/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFE2A8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b8d7a2]" />
                  Climate conditions
                  <span className="text-white/35">/</span>
                  Location forecast
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {weather?.county ?? county}
                </h2>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-white/55">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Kenya · Forecast location
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="sr-only" htmlFor="pulse-county">
                  Choose forecast location
                </label>
                <select
                  id="pulse-county"
                  value={county}
                  onChange={(event) => {
                    setCounty(event.target.value);
                    setCountyAdjusted(false);
                  }}
                  className="min-h-11 rounded-xl border border-white/15 bg-[#1a1424] px-3 text-sm text-white outline-none transition focus:border-[#FFE2A8]/60"
                >
                  {COUNTIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={refresh}
                  disabled={weatherLoading || alertsLoading}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-wait disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${weatherLoading ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                  Refresh
                </button>
              </div>
            </div>

            {countyAdjusted && (
              <p className="mt-4 rounded-xl border border-amber-200/20 bg-amber-100/[0.06] px-3 py-2 text-xs leading-relaxed text-amber-100/85">
                Your profile county is not in the currently supported forecast
                locations. Showing Nairobi until a supported location is selected.
              </p>
            )}

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {weather ? (
                <>
                  <Metric
                    icon={ThermometerSun}
                    label="Air temperature"
                    value={`${Math.round(weather.current.tempC)}°`}
                    detail="Current provider value"
                  />
                  <Metric
                    icon={Droplets}
                    label="Humidity"
                    value={`${Math.round(weather.current.humidityPct)}%`}
                    detail="Relative humidity"
                  />
                  <Metric
                    icon={Wind}
                    label="Wind"
                    value={`${Math.round(weather.current.windKph)} km/h`}
                    detail="Near-surface wind"
                  />
                  <Metric
                    icon={CloudSun}
                    label="7-day rainfall"
                    value={`${Math.round(forecastTotal)} mm`}
                    detail="Forecast accumulation"
                  />
                </>
              ) : (
                <div className="sm:col-span-2 lg:col-span-4">
                  <EmptyState
                    title={weatherLoading ? "Loading location forecast" : "Forecast unavailable"}
                    detail={
                      weatherError
                        ? "The weather service could not be reached. Try refreshing in a moment."
                        : "Weather values will appear here when the service responds."
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {weather && (
          <div className="grid gap-5 xl:grid-cols-[1.55fr_0.85fr]">
            <section
              id="pulse-forecast"
              className="rounded-[24px] border border-white/10 bg-[#100b1b]/75 p-5 backdrop-blur-xl sm:p-6"
              aria-labelledby="forecast-title"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE2A8]">
                    Next 7 days
                  </p>
                  <h2 id="forecast-title" className="mt-1 text-lg font-semibold text-white">
                    Rainfall outlook
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-white/60">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  Forecast · mm
                </span>
              </div>

              {forecast.length ? (
                <div
                  className="mt-6 grid grid-cols-7 gap-2"
                  role="img"
                  aria-label={`Seven-day rainfall forecast totaling ${Math.round(forecastTotal)} millimeters`}
                >
                  {forecast.map((day) => {
                    const height = Math.max(5, (day.rainfallMm / maxRain) * 100);
                    return (
                      <div key={day.date} className="flex min-w-0 flex-col items-center">
                        <span className="mb-2 text-[10px] font-medium text-white/65">
                          {Math.round(day.rainfallMm)}
                        </span>
                        <div className="flex h-28 w-full items-end rounded-xl bg-white/[0.035] p-1">
                          <div
                            className="w-full rounded-lg bg-gradient-to-t from-[#4e91a4] to-[#b4e0d5] shadow-[0_0_18px_-8px_rgba(180,224,213,0.8)]"
                            style={{ height: `${height}%` }}
                          />
                        </div>
                        <span className="mt-2 text-[10px] text-white/55">
                          {formatDate(day.date, { weekday: "short" })}
                        </span>
                        <span className="mt-1 text-[9px] text-white/35">
                          {Math.round(day.precipitationProbability)}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState title="No daily forecast" detail="The provider returned no forecast days." />
              )}
              <p className="mt-4 text-[11px] leading-relaxed text-white/45">
                Daily totals and precipitation probabilities are forecasts, not
                measurements. Local conditions can differ.
              </p>
            </section>

            <section className="rounded-[24px] border border-white/10 bg-[#100b1b]/75 p-5 backdrop-blur-xl sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE2A8]">
                Field context
              </p>
              <h2 className="mt-1 text-lg font-semibold text-white">Guidance, with context</h2>
              <div className="mt-5 flex gap-3 rounded-2xl border border-[#FFE2A8]/15 bg-[#FFE2A8]/[0.055] p-4">
                <span className="mt-0.5 shrink-0 text-[#FFE2A8]">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-sm leading-relaxed text-white/80">
                  {weather.advisory.en}
                </p>
              </div>
              <div className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-white/45">
                <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Rule-based guidance from forecast inputs. It is not a validated
                  agronomic recommendation or an official warning.
                </span>
              </div>
              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-white/50">Surface soil moisture</span>
                  <span className="font-semibold text-white">
                    {Math.round(weather.current.soilMoisturePct)}%
                  </span>
                </div>
                <p className="mt-1 text-[10px] leading-relaxed text-white/40">
                  Model-derived estimate where available; not an on-farm sensor reading.
                </p>
              </div>
            </section>
          </div>
        )}

        <section
          id="pulse-alerts"
          className="rounded-[24px] border border-white/10 bg-[#100b1b]/75 p-5 backdrop-blur-xl sm:p-6"
          aria-labelledby="alerts-title"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE2A8]">
                ClimateShield · Workspace
              </p>
              <h2 id="alerts-title" className="mt-1 text-lg font-semibold text-white">
                Saved alert records
              </h2>
            </div>
            <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-white/50">
              Not an official warning feed
            </span>
          </div>

          {!user ? (
            <div className="mt-4">
              <EmptyState
                title="Sign in to view workspace alerts"
                detail="Only alerts saved for your organization appear here. This list does not monitor hazards or replace public authority warnings."
              />
            </div>
          ) : alertsLoading && !alerts ? (
            <div className="mt-4">
              <EmptyState title="Loading saved alerts" detail="Checking your organization's alert records." />
            </div>
          ) : alertsError ? (
            <div className="mt-4">
              <EmptyState
                title="Could not load saved alerts"
                detail="Try refreshing. No conclusion about local hazard conditions can be drawn from this error."
              />
            </div>
          ) : alerts?.length ? (
            <div className="mt-4 divide-y divide-white/[0.07]">
              {alerts.map((alert) => (
                <article key={alert.id} className="flex flex-wrap items-start gap-3 py-4 first:pt-1 last:pb-1">
                  <span className="mt-0.5 rounded-lg border border-white/10 bg-white/[0.04] p-2 text-[#FFE2A8]">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">
                      {alert.title || alert.message || "Untitled alert record"}
                    </h3>
                    {alert.title && alert.message && (
                      <p className="mt-1 text-xs leading-relaxed text-white/55">{alert.message}</p>
                    )}
                    <p className="mt-1 text-[10px] text-white/40">
                      {[alert.county, alert.severity, (alert.issuedAt || alert.createdAt) && formatDate(alert.issuedAt || alert.createdAt!, { dateStyle: "medium", timeStyle: "short" })]
                        .filter(Boolean)
                        .join(" · ") || "No location or issue time recorded"}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white/55">
                    {alert.severity || "Record"}
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-4">
              <EmptyState
                title="No alert records saved"
                detail="This only means your workspace has no alert records. It does not indicate that weather or hazard risk is absent."
              />
            </div>
          )}
        </section>

        {weather && (
          <footer className="flex flex-col gap-2 border-t border-white/10 px-1 pt-4 text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Source: {sourceIsLive ? "Open-Meteo forecast API" : "Synthetic fallback data"}
              {" · "}
              {sourceIsLive ? "Forecast, not a local observation" : "Illustrative only"}
            </p>
            <p>Updated {formatDate(weather.generatedAt, { dateStyle: "medium", timeStyle: "short" })} · EAT</p>
          </footer>
        )}
      </div>
    </ScenePageLayout>
  );
}
