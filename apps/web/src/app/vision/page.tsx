"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DataModeBadge, DataModeNotice } from "@/components/DataModeNotice";
import { useApi } from "@/lib/use-api";
import { useAuth } from "@/lib/auth";

type AlignmentItem = {
  vision: string;
  status: string;
  evidence: string;
  limitation: string;
};

type Alignment = {
  generatedAt: string;
  overall: string;
  truthRule: string;
  closedByThisBuild: string[];
  externalDependencies: Array<{ vision: string; limitation: string }>;
  items: AlignmentItem[];
};

type SatelliteStatus = {
  mode: string;
  provider: string;
  note: string;
  configured: boolean;
  validated: boolean;
};

type Outlook = {
  status: "assessed" | "insufficient_data";
  county: string;
  horizonDays: number;
  answer: string;
  expectedRainfallMm?: number;
  medianHistoricalMm?: number;
  droughtProbabilityPct?: number | null;
  droughtSignal?: string;
  evidence?: { weatherSource: string; archiveSource: string; archiveDays: number };
  validated: boolean;
  caveats?: string[];
};

type Recommendation = {
  status: "assessed" | "insufficient_data";
  county: string;
  headline?: string;
  recommendation?: string;
  margin?: number | null;
  ranking?: Array<{
    crop: string;
    score: number;
    waterBalancePct: number;
    heatStress: string;
  }>;
  uncertainty?: string;
  validated: boolean;
};

type PriceForecast = {
  status: "forecast" | "insufficient_data";
  commodity: string;
  answer: string;
  direction?: string;
  expectedChangePct?: number;
  nextMonthEstimatePerKg?: number;
  confidence?: string;
  validated: boolean;
};

type CreditAssessment = {
  status: "indicative" | "insufficient_data";
  score?: number;
  band?: string;
  composite?: number;
  answer?: string;
  historicalYield?: {
    records: number;
    averageYieldKgHa: number | null;
    benchmarkYieldKgHa: number;
    measured: boolean;
  };
  factors?: Array<{
    factor: string;
    score: number | null;
    weight: number;
    direction: string;
    evidence: string;
  }>;
  notLenderDecision?: boolean;
  validated?: boolean;
};

type ClaimAssessment = {
  status: "assessed" | "insufficient_data";
  claimId: string;
  trigger: string;
  answer: string;
  triggerMet?: boolean;
  recommendation: string;
  settlement: string;
  satelliteVerification: string;
  humanReviewRequired: boolean;
  validated: boolean;
};

type Impact = {
  metrics: Record<
    string,
    { value: number; unit: string; measured: boolean; source: string }
  >;
  caveats: string[];
};

function n(value: number | null | undefined, digits = 0) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return value.toLocaleString(undefined, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function modeOf(item: AlignmentItem): string {
  const status = item.status.toLowerCase();
  if (status.includes("external")) return "unavailable";
  if (status.includes("partial")) return "partial";
  if (status.includes("not_claimed")) return "not_measured";
  if (status.includes("implemented")) return "available";
  return "partial";
}

export default function VisionPage() {
  const { user } = useAuth();
  const signedIn = Boolean(user);

  const [county, setCounty] = useState("Nakuru");
  const [crop, setCrop] = useState("Maize");
  const [commodity, setCommodity] = useState("Maize");
  const [claimId, setClaimId] = useState("");

  const alignment = useApi<Alignment>("/vision/alignment");
  const satellite = useApi<SatelliteStatus>("/vision/satellite-status");

  const outlook = useApi<Outlook>(
    `/vision/seasonal-outlook?county=${encodeURIComponent(county)}&horizonDays=90`,
    { enabled: signedIn },
  );
  const recommendation = useApi<Recommendation>(
    `/vision/crop-recommendation?county=${encodeURIComponent(county)}&crop=${encodeURIComponent(crop)}`,
    { enabled: signedIn },
  );
  const price = useApi<PriceForecast>(
    `/vision/price-forecast?commodity=${encodeURIComponent(commodity)}`,
    { enabled: signedIn },
  );
  const credit = useApi<CreditAssessment>("/vision/credit-assessment", {
    enabled: signedIn,
  });
  const claim = useApi<ClaimAssessment>(
    claimId ? `/vision/claims/${encodeURIComponent(claimId)}/assessment` : null,
    { enabled: signedIn && Boolean(claimId) },
  );
  const impact = useApi<Impact>("/vision/impact", { enabled: signedIn });

  return (
    <>
      <PageHeader section="Vision alignment" />
      <main
        id="main-content"
        className="mx-auto w-full max-w-scene px-4 pb-28 pt-24 sm:px-6 md:pt-28"
      >
        <Breadcrumbs items={[{ label: "Vision alignment" }]} />

        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFE2A8]">
          ClimateOS Africa · Vision alignment
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          What the vision asks, and what this build actually does
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
          This page is generated from the running API. Every function that can be
          computed from data available here is implemented — and labelled{" "}
          <strong className="text-white">unvalidated</strong>. Validation,
          satellite imagery, registry APIs, licensed underwriting and continental
          scale remain external requirements. The program does not claim a 100%
          match.
        </p>

        {alignment.data && (
          <div className="mt-5 rounded-2xl border border-[#FFD58A]/30 bg-[#FFD58A]/10 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <DataModeBadge mode="partial" label={alignment.data.overall.replace(/_/g, " ")} />
              <p className="text-xs leading-relaxed text-white/80">
                {alignment.data.truthRule}
              </p>
            </div>
          </div>
        )}

        {/* Live analyses — requires sign-in */}
        <section id="live" className="mt-8 scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-white">
            Live analyses
          </h2>
          <p className="text-xs text-white/55">
            Real computations from weather, records and asking prices. Each result
            states its method and limits.
          </p>

          {!signedIn && (
            <div className="mt-4 rounded-2xl border border-white/12 bg-white/[0.04] p-4 text-sm text-white/70">
              These analyses require a signed-in account.{" "}
              <Link href="/login" className="underline hover:text-white">
                Sign in with a demo role
              </Link>{" "}
              to run them. The honesty register below is public.
            </div>
          )}

          {signedIn && (
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Panel
                title="90-day seasonal outlook"
                mode="available"
                subtitle="Empirical drought probability from the historical archive."
                toolbar={
                  <div className="flex flex-wrap items-end gap-2">
                    <Field label="County" value={county} onChange={setCounty} />
                    <button
                      type="button"
                      className="pill-btn !min-h-[40px]"
                      onClick={() => void outlook.reload()}
                    >
                      Refresh
                    </button>
                  </div>
                }
                loading={outlook.loading}
                error={outlook.error}
                onRetry={outlook.reload}
              >
                {outlook.data && (
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed text-white/80">
                      {outlook.data.answer}
                    </p>
                    {outlook.data.status === "assessed" && (
                      <dl className="grid grid-cols-2 gap-2 text-xs">
                        <Stat
                          label="Drought probability"
                          value={
                            outlook.data.droughtProbabilityPct === null ||
                            outlook.data.droughtProbabilityPct === undefined
                              ? "—"
                              : `${outlook.data.droughtProbabilityPct}%`
                          }
                        />
                        <Stat label="Signal" value={outlook.data.droughtSignal ?? "—"} />
                        <Stat
                          label="Expected rainfall"
                          value={`${n(outlook.data.expectedRainfallMm, 1)} mm`}
                        />
                        <Stat
                          label="Median history"
                          value={`${n(outlook.data.medianHistoricalMm, 1)} mm`}
                        />
                      </dl>
                    )}
                    <Caveats items={outlook.data.caveats} />
                    <p className="text-[10px] text-white/40">
                      Source: {outlook.data.evidence?.weatherSource ?? "—"} +{" "}
                      {outlook.data.evidence?.archiveSource ?? "—"} ·{" "}
                      {outlook.data.evidence?.archiveDays ?? 0} archive days ·
                      validated: {String(outlook.data.validated)}
                    </p>
                  </div>
                )}
              </Panel>

              <Panel
                title="Crop recommendation"
                mode="available"
                subtitle="Transparent water-balance ranking of ten crops."
                toolbar={
                  <div className="flex flex-wrap items-end gap-2">
                    <Field label="County" value={county} onChange={setCounty} />
                    <Field label="Current crop" value={crop} onChange={setCrop} />
                    <button
                      type="button"
                      className="pill-btn !min-h-[40px]"
                      onClick={() => void recommendation.reload()}
                    >
                      Refresh
                    </button>
                  </div>
                }
                loading={recommendation.loading}
                error={recommendation.error}
                onRetry={recommendation.reload}
              >
                {recommendation.data && (
                  <div className="space-y-3">
                    <p className="font-display text-lg font-bold text-white">
                      {recommendation.data.headline ??
                        "Run the ranking to see a recommendation."}
                    </p>
                    {recommendation.data.ranking && (
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/12 text-[10px] uppercase tracking-wider text-white/50">
                              <th className="py-2 pr-2">Crop</th>
                              <th className="py-2 pr-2">Score</th>
                              <th className="py-2 pr-2">Water balance</th>
                              <th className="py-2">Heat</th>
                            </tr>
                          </thead>
                          <tbody>
                            {recommendation.data.ranking.map((row) => (
                              <tr key={row.crop} className="border-b border-white/8 text-white/75">
                                <td className="py-2 pr-2 font-medium text-white">{row.crop}</td>
                                <td className="py-2 pr-2">{n(row.score, 1)}</td>
                                <td className="py-2 pr-2">{n(row.waterBalancePct, 0)}%</td>
                                <td className="py-2">{row.heatStress.replace(/_/g, " ")}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    <p className="text-[11px] leading-relaxed text-white/55">
                      {recommendation.data.uncertainty}
                    </p>
                    <p className="text-[10px] text-white/40">
                      validated: {String(recommendation.data.validated)} · the farmer
                      and an extension officer decide.
                    </p>
                  </div>
                )}
              </Panel>

              <Panel
                title="Asking-price direction"
                mode="available"
                subtitle="Trend on recorded asking prices, not transactions."
                toolbar={
                  <div className="flex flex-wrap items-end gap-2">
                    <Field label="Commodity" value={commodity} onChange={setCommodity} />
                    <button
                      type="button"
                      className="pill-btn !min-h-[40px]"
                      onClick={() => void price.reload()}
                    >
                      Refresh
                    </button>
                  </div>
                }
                loading={price.loading}
                error={price.error}
                onRetry={price.reload}
              >
                {price.data && (
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed text-white/80">
                      {price.data.answer}
                    </p>
                    {price.data.status === "forecast" && (
                      <dl className="grid grid-cols-2 gap-2 text-xs">
                        <Stat label="Direction" value={price.data.direction ?? "—"} />
                        <Stat
                          label="Expected change"
                          value={`${n(price.data.expectedChangePct, 1)}%`}
                        />
                        <Stat
                          label="Next-month estimate"
                          value={`${n(price.data.nextMonthEstimatePerKg, 2)} / kg`}
                        />
                        <Stat label="Confidence" value={price.data.confidence ?? "—"} />
                      </dl>
                    )}
                    <p className="text-[10px] text-white/40">
                      Asking prices only · validated: {String(price.data.validated)}
                    </p>
                  </div>
                )}
              </Panel>

              <Panel
                title="Composite credit assessment"
                mode="partial"
                subtitle="Repayment, historical yield, water, climate and market factors."
                loading={credit.loading}
                error={credit.error}
                onRetry={credit.reload}
              >
                {credit.data && (
                  <div className="space-y-3">
                    {credit.data.status === "indicative" ? (
                      <>
                        <div className="flex flex-wrap items-center gap-3">
                          <Stat label="Score" value={String(credit.data.score ?? "—")} />
                          <Stat label="Band" value={credit.data.band ?? "—"} />
                          <Stat
                            label="Composite"
                            value={n(credit.data.composite, 1)}
                          />
                        </div>
                        {credit.data.factors && (
                          <ul className="space-y-1.5 text-xs">
                            {credit.data.factors.map((factor) => (
                              <li key={factor.factor} className="flex flex-wrap justify-between gap-2 border-b border-white/8 pb-1.5">
                                <span className="text-white/75">{factor.factor}</span>
                                <span className="text-white/50">
                                  {factor.score === null
                                    ? "insufficient data"
                                    : `${n(factor.score, 1)} / 100`}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <p className="text-[11px] leading-relaxed text-white/55">
                          {credit.data.answer ??
                            "Missing factors are excluded and reported, never invented."}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm text-white/70">
                        No farmer profile is available for this request.
                      </p>
                    )}
                    <p className="text-[10px] text-white/40">
                      Not a lender decision · human review required · validated:{" "}
                      {String(credit.data.validated)}
                    </p>
                  </div>
                )}
              </Panel>

              <Panel
                title="Weather-trigger claim assessment"
                mode="partial"
                subtitle="Checks a claim's trigger window against observed weather."
                toolbar={
                  <div className="flex flex-wrap items-end gap-2">
                    <Field
                      label="Claim ID"
                      value={claimId}
                      onChange={setClaimId}
                      placeholder="Paste a claim id"
                    />
                    <button
                      type="button"
                      className="pill-btn !min-h-[40px]"
                      onClick={() => void claim.reload()}
                    >
                      Assess
                    </button>
                  </div>
                }
                loading={claim.loading}
                error={claim.error}
                onRetry={claim.reload}
              >
                {claim.data && (
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed text-white/80">
                      {claim.data.answer}
                    </p>
                    <dl className="grid grid-cols-2 gap-2 text-xs">
                      <Stat label="Trigger" value={claim.data.trigger.replace(/_/g, " ")} />
                      <Stat
                        label="Trigger met"
                        value={
                          claim.data.triggerMet === undefined
                            ? "—"
                            : claim.data.triggerMet
                              ? "Yes"
                              : "No"
                        }
                      />
                      <Stat
                        label="Recommendation"
                        value={claim.data.recommendation.replace(/_/g, " ")}
                      />
                      <Stat label="Settlement" value={claim.data.settlement} />
                      <Stat
                        label="Satellite verification"
                        value={claim.data.satelliteVerification}
                      />
                      <Stat
                        label="Human review"
                        value={claim.data.humanReviewRequired ? "Required" : "No"}
                      />
                    </dl>
                    <p className="text-[10px] text-white/40">
                      Weather trigger only · payout is simulated · validated:{" "}
                      {String(claim.data.validated)}
                    </p>
                  </div>
                )}
                {!claimId && (
                  <p className="text-sm text-white/60">
                    Enter a claim ID to evaluate its weather trigger. Use the claims
                    page to find one.
                  </p>
                )}
              </Panel>

              <Panel
                title="Record-derived impact"
                mode="available"
                subtitle="Farms, food, water, trees, carbon and credits from records."
                loading={impact.loading}
                error={impact.error}
                onRetry={impact.reload}
              >
                {impact.data && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {Object.entries(impact.data.metrics).map(([key, metric]) => (
                        <Stat
                          key={key}
                          label={key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())}
                          value={`${n(metric.value, metric.unit === "tCO2e" ? 2 : 0)} ${metric.unit}${
                            metric.measured ? "" : " (no records)"
                          }`}
                        />
                      ))}
                    </div>
                    <Caveats items={impact.data.caveats} />
                  </div>
                )}
              </Panel>
            </div>
          )}
        </section>

        {/* Satellite status */}
        {satellite.data && (
          <section className="mt-8">
            <DataModeNotice mode={satellite.data.mode} title="Satellite / Earth observation">
              {satellite.data.note} Provider: {satellite.data.provider}. Configured:{" "}
              {String(satellite.data.configured)}.
            </DataModeNotice>
          </section>
        )}

        {/* Alignment register */}
        <section id="register" className="mt-8 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Claim-by-claim register
              </h2>
              <p className="text-xs text-white/55">
                Every vision statement, what this build does, and the honest gap.
              </p>
            </div>
            <button
              type="button"
              className="pill-btn !min-h-[40px]"
              onClick={() => void alignment.reload()}
            >
              Refresh
            </button>
          </div>

          {alignment.loading && (
            <p className="mt-4 text-sm text-white/60">Reading alignment register…</p>
          )}
          {alignment.error && (
            <p className="mt-4 text-sm text-amber-100">
              The alignment register could not be loaded: {alignment.error}
            </p>
          )}

          {alignment.data && (
            <>
              <div className="mt-4 space-y-2 sm:hidden">
                {alignment.data.items.map((item) => (
                  <article
                    key={item.vision}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">{item.vision}</h3>
                      <DataModeBadge mode={modeOf(item)} label={item.status.replace(/_/g, " ")} />
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-white/60">
                      <span className="text-white/80">Evidence:</span> {item.evidence}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/55">
                      <span className="text-white/80">Gap:</span> {item.limitation}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-white/12 sm:block">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/12 bg-white/[0.04] text-[10px] uppercase tracking-wider text-white/55">
                      <th className="px-3 py-3 font-semibold">Vision statement</th>
                      <th className="px-3 py-3 font-semibold">Status</th>
                      <th className="px-3 py-3 font-semibold">What this build does</th>
                      <th className="px-3 py-3 font-semibold">Honest gap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alignment.data.items.map((item) => (
                      <tr key={item.vision} className="border-b border-white/8 align-top text-white/80">
                        <td className="px-3 py-3 font-medium text-white">{item.vision}</td>
                        <td className="px-3 py-3">
                          <DataModeBadge mode={modeOf(item)} label={item.status.replace(/_/g, " ")} />
                        </td>
                        <td className="px-3 py-3 text-xs leading-relaxed text-white/65">
                          {item.evidence}
                        </td>
                        <td className="px-3 py-3 text-xs leading-relaxed text-white/55">
                          {item.limitation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-white/12 bg-white/[0.03] p-5">
          <h2 className="font-display text-xl font-bold text-white">
            What is still external
          </h2>
          <p className="mt-1 text-xs text-white/55">
            These cannot be produced by writing code alone. They need partners,
            credentials, licences, audits and a real deployment.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-white/65">
            <li>Independent validation of each hazard, crop and credit model.</li>
            <li>Satellite / Earth-observation credentials and a validated imagery pipeline.</li>
            <li>Carbon registry API and independent third-party audit.</li>
            <li>Licensed lending, insurance underwriting, fairness testing and settlement.</li>
            <li>Official government, meteorological and hydrology data agreements.</li>
            <li>Farmer income and impact evaluation with a credible baseline.</li>
            <li>Production SLO history and country-by-country operational acceptance.</li>
          </ul>
          <p className="mt-3 text-[11px] text-white/50">
            Full written assessment:{" "}
            <Link href="/status" className="underline hover:text-white">
              capability status
            </Link>{" "}
            · repository files{" "}
            <code className="rounded bg-white/10 px-1 py-0.5">docs/vision-alignment.md</code>{" "}
            and{" "}
            <code className="rounded bg-white/10 px-1 py-0.5">docs/claims-and-evidence.md</code>.
          </p>
        </section>
      </main>
    </>
  );
}

function Panel({
  title,
  subtitle,
  mode,
  toolbar,
  loading,
  error,
  onRetry,
  children,
}: {
  title: string;
  subtitle: string;
  mode: string;
  toolbar?: React.ReactNode;
  loading: boolean;
  error: string | null;
  onRetry: () => Promise<void>;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded-2xl border border-white/12 bg-white/[0.035] p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-lg font-bold text-white">{title}</h3>
            <DataModeBadge mode={mode} />
          </div>
          <p className="mt-0.5 text-[11px] text-white/50">{subtitle}</p>
        </div>
      </div>
      {toolbar && <div className="mt-3">{toolbar}</div>}
      <div className="mt-3">
        {loading && <p className="text-xs text-white/55">Loading…</p>}
        {error && !loading && (
          <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 p-3">
            <p className="text-xs text-amber-100">{error}</p>
            <button
              type="button"
              className="pill-btn mt-2 !min-h-[40px]"
              onClick={() => void onRetry()}
            >
              Try again
            </button>
          </div>
        )}
        {!loading && !error && children}
      </div>
    </article>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-1 text-[10px] font-semibold uppercase tracking-wider text-white/50">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-[40px] w-36 rounded-lg border border-white/15 bg-[#0E081C]/70 px-2.5 text-xs font-normal normal-case tracking-normal text-white placeholder:text-white/30 focus:border-[#FFE2A8]/60 focus:outline-none"
      />
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2">
      <dt className="text-[9px] font-bold uppercase tracking-wider text-white/45">
        {label}
      </dt>
      <dd className="mt-0.5 text-xs font-semibold text-white/85">{value}</dd>
    </div>
  );
}

function Caveats({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className="list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-white/50">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
