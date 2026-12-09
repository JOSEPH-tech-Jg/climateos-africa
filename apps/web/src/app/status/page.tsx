"use client";

import Link from "next/link";
import { useApi } from "@/lib/use-api";
import { DataModeBadge } from "@/components/DataModeNotice";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { useI18n } from "@/lib/i18n";

type IntegrationMode = {
  mode: string;
  provider?: string;
  fallback?: string;
  note?: string;
};

type Outcome = {
  outcome: string;
  status: string;
  available: string[];
  simulated: string[];
  manual: string[];
  unavailable: string[];
  evidence: string;
};

type Claim = {
  claim: string;
  status: string;
  verified: boolean;
  note: string;
};

type Capabilities = {
  generatedAt: string;
  environment: string;
  integrationModes: Record<string, IntegrationMode>;
  outcomes: Outcome[];
  stakeholderAccess: Array<{ role: string; sees: string }>;
  claims: Claim[];
  honesty: { rule: string; evidenceRegister: string; acceptanceStandard: string };
};

function titleCase(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

const SECTIONS = [
  { id: "integrations", label: "Integration modes" },
  { id: "outcomes", label: "Five outcomes" },
  { id: "access", label: "Stakeholder access" },
  { id: "claims", label: "Claims register" },
  { id: "honesty", label: "Honesty rule" },
];

export default function StatusPage() {
  const { t } = useI18n();
  const { data, loading, error, reload } = useApi<Capabilities>("/system/capabilities");

  const modeCounts = data
    ? Object.values(data.integrationModes).reduce<Record<string, number>>((acc, value) => {
        acc[value.mode] = (acc[value.mode] ?? 0) + 1;
        return acc;
      }, {})
    : {};

  return (
    <>
      <PageHeader section="Capability status" />
      <main
        id="main-content"
        className="mx-auto w-full max-w-scene px-4 pb-28 pt-24 sm:px-6 md:pt-28"
      >
        <Breadcrumbs items={[{ label: "Capability status" }]} />

        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFE2A8]">
          ClimateOS Africa · Capability register
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          What is live, simulated, manual, or unavailable
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
          This page is generated from the running API, not from marketing copy. A
          capability is only complete when its acceptance evidence has been produced
          and reviewed. Demo and sandbox data are labelled as such.
        </p>

        <nav
          aria-label={t("status.onThisPage")}
          className="mt-5 flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
        >
          <span className="flex min-h-[32px] items-center text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
            {t("status.onThisPage")}
          </span>
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex min-h-[40px] items-center rounded-full border border-white/15 bg-white/[0.05] px-3 text-[11px] font-semibold text-white/75 hover:bg-white/10 hover:text-white"
            >
              {section.label}
            </a>
          ))}
        </nav>

        {loading && <p className="mt-6 text-sm text-white/60">Reading capability register…</p>}
        {error && (
          <div className="mt-6 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-4">
            <p className="text-sm text-amber-100">The capability register could not be loaded: {error}</p>
            <button type="button" className="pill-btn mt-3" onClick={() => void reload()}>
              Try again
            </button>
          </div>
        )}

        {data && (
          <div className="mt-6 space-y-8">
            <section aria-label={t("status.summary")} className="rounded-2xl border border-white/12 bg-white/[0.035] p-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">{t("status.summary")}</h2>
                  <p className="text-xs text-white/55">
                    {Object.keys(data.integrationModes).length} services · {data.outcomes.length} outcomes ·{" "}
                    {data.claims.length} claims
                  </p>
                </div>
                <button type="button" className="pill-btn !min-h-[40px]" onClick={() => void reload()}>
                  Refresh
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {Object.entries(modeCounts).map(([mode, count]) => (
                  <span key={mode} className="inline-flex items-center gap-2">
                    <DataModeBadge mode={mode} />
                    <span className="text-xs font-semibold text-white/70">×{count}</span>
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[10px] text-white/40">
                Generated {new Date(data.generatedAt).toLocaleString()} · environment {data.environment}
              </p>
            </section>

            <section aria-labelledby="integrations-title" id="integrations" className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Integration modes
                  </h2>
                  <p className="text-xs text-white/55">
                    Each external service and what its current mode means for you.
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2 sm:hidden">
                {Object.entries(data.integrationModes).map(([key, value]) => (
                  <article key={key} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">{titleCase(key)}</h3>
                      <DataModeBadge mode={value.mode} />
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-white/60">
                      {value.provider ?? "—"}
                      {value.fallback ? ` · fallback: ${value.fallback}` : ""}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/55">{value.note ?? "—"}</p>
                  </article>
                ))}
              </div>

              <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-white/12 sm:block">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/12 bg-white/[0.04] text-[10px] uppercase tracking-wider text-white/55">
                      <th className="px-3 py-3 font-semibold">Service</th>
                      <th className="px-3 py-3 font-semibold">Mode</th>
                      <th className="px-3 py-3 font-semibold">Provider</th>
                      <th className="px-3 py-3 font-semibold">What that means</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(data.integrationModes).map(([key, value]) => (
                      <tr key={key} className="border-b border-white/8 text-white/80">
                        <td className="px-3 py-3 font-medium text-white">{titleCase(key)}</td>
                        <td className="px-3 py-3">
                          <DataModeBadge mode={value.mode} />
                        </td>
                        <td className="px-3 py-3 text-xs text-white/60">
                          {value.provider ?? "—"}
                          {value.fallback ? ` · fallback: ${value.fallback}` : ""}
                        </td>
                        <td className="px-3 py-3 text-xs leading-relaxed text-white/60">
                          {value.note ?? "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-labelledby="outcomes-title" id="outcomes" className="scroll-mt-24">
              <h2 id="outcomes-title" className="font-display text-2xl font-bold text-white">
                Five outcomes
              </h2>
              <p className="text-xs text-white/55">
                Predict, protect, finance, restore and prosper — with explicit gaps.
              </p>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                {data.outcomes.map((outcome) => (
                  <article
                    key={outcome.outcome}
                    className="rounded-2xl border border-white/12 bg-white/[0.035] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-white">{outcome.outcome}</h3>
                      <DataModeBadge mode={outcome.status} />
                    </div>
                    <div className="mt-4 space-y-3 text-xs leading-relaxed">
                      <Group title="Available" items={outcome.available} tone="text-emerald-100" />
                      {outcome.simulated.length > 0 && (
                        <Group title="Simulated" items={outcome.simulated} tone="text-amber-100" />
                      )}
                      {outcome.manual.length > 0 && (
                        <Group title="Manual" items={outcome.manual} tone="text-sky-100" />
                      )}
                      <Group title="Unavailable" items={outcome.unavailable} tone="text-rose-100" />
                    </div>
                    <p className="mt-4 border-t border-white/10 pt-3 text-[10px] text-white/40">
                      Evidence register: {outcome.evidence}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="access-title" id="access" className="scroll-mt-24">
              <h2 id="access-title" className="font-display text-2xl font-bold text-white">
                Stakeholder access
              </h2>
              <p className="text-xs text-white/55">
                What each role can see.{" "}
                <Link href="/login" className="underline hover:text-white">
                  Sign in with a demo role
                </Link>{" "}
                to try it.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.stakeholderAccess.map((entry) => (
                  <div key={entry.role} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-sm font-semibold text-white">{titleCase(entry.role)}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">{entry.sees}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="claims-title" id="claims" className="scroll-mt-24">
              <h2 id="claims-title" className="font-display text-2xl font-bold text-white">
                Claims register
              </h2>
              <p className="text-xs text-white/55">
                Every public claim, its status, and whether evidence has been reviewed.
              </p>

              <div className="mt-4 space-y-2 sm:hidden">
                {data.claims.map((claim) => (
                  <article key={claim.claim} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">{claim.claim}</h3>
                      <DataModeBadge mode={claim.status} />
                    </div>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
                      Verified: {claim.verified ? "Yes" : "No"}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/60">{claim.note}</p>
                  </article>
                ))}
              </div>

              <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-white/12 sm:block">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/12 bg-white/[0.04] text-[10px] uppercase tracking-wider text-white/55">
                      <th className="px-3 py-3 font-semibold">Claim</th>
                      <th className="px-3 py-3 font-semibold">Status</th>
                      <th className="px-3 py-3 font-semibold">Verified</th>
                      <th className="px-3 py-3 font-semibold">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.claims.map((claim) => (
                      <tr key={claim.claim} className="border-b border-white/8 text-white/80">
                        <td className="px-3 py-3 font-medium text-white">{claim.claim}</td>
                        <td className="px-3 py-3">
                          <DataModeBadge mode={claim.status} />
                        </td>
                        <td className="px-3 py-3 text-xs text-white/60">
                          {claim.verified ? "Yes" : "No"}
                        </td>
                        <td className="px-3 py-3 text-xs leading-relaxed text-white/60">{claim.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              id="honesty"
              aria-labelledby="honesty-heading"
              className="scroll-mt-24 rounded-2xl border border-[#FFD58A]/30 bg-[#FFD58A]/10 p-5"
            >
              <h2 id="honesty-heading" className="font-display text-xl font-bold text-white">Honesty rule</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{data.honesty.rule}</p>
              <p className="mt-2 text-xs text-white/60">
                Acceptance standard: {data.honesty.acceptanceStandard} · Evidence register:{" "}
                {data.honesty.evidenceRegister}
              </p>
              <p className="mt-2 text-xs text-white/60">
                See the claim-by-claim mapping in the{" "}
                <Link href="/vision" className="underline hover:text-white">
                  vision alignment register
                </Link>
                .
              </p>
            </section>
          </div>
        )}
      </main>
    </>
  );
}

function Group({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className={`text-[10px] font-bold uppercase tracking-wider ${tone}`}>{title}</p>
      <ul className="mt-1 list-disc space-y-1 pl-4 text-white/65">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
