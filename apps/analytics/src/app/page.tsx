"use client";

import { RainfallChart, YieldChart, MarketChart } from "@climateos/charts";
import { AnalyticsGate } from "@/components/AnalyticsGate";
import { useApi } from "@/lib/use-api";

type Summary = {
  tenantId: string;
  farmers: number;
  farms: number;
  alerts: number;
  loans: number;
  policies: number;
  listings: number;
  notifications: number;
  generatedAt: string;
};

export default function BiReportsPage() {
  const { data, loading, error, reload } = useApi<Summary>("/system/summary");

  return (
    <AnalyticsGate>
      <div className="space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">BI reports</h1>
            <p className="text-sm text-white/60">Tenant activity, rainfall, yield and market views.</p>
          </div>
          <button type="button" className="btn" onClick={() => void reload()}>
            Refresh
          </button>
        </header>
        {loading && <p className="text-sm text-white/60">Loading report…</p>}
        {error && <p className="card text-sm text-amber-100">{error}</p>}
        {data && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ["Farmers", data.farmers],
                ["Farms", data.farms],
                ["Loan applications", data.loans],
                ["Market listings", data.listings],
              ].map(([label, value]) => (
                <div key={String(label)} className="card">
                  <p className="card-title">{label}</p>
                  <p className="metric">{Number(value).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="card">
                <p className="card-title">Dekadal rainfall (mm)</p>
                <RainfallChart />
              </div>
              <div className="card">
                <p className="card-title">Yield forecast (t/ha)</p>
                <YieldChart />
              </div>
              <div className="card lg:col-span-2">
                <p className="card-title">Market price index</p>
                <MarketChart />
              </div>
            </div>
            <p className="text-xs text-white/40">
              Generated {new Date(data.generatedAt).toLocaleString()} · tenant {data.tenantId}
            </p>
          </>
        )}
      </div>
    </AnalyticsGate>
  );
}
