"use client";

import { ForecastChart } from "@climateos/charts";
import { AnalyticsGate } from "@/components/AnalyticsGate";
import { useApi } from "@/lib/use-api";

type Row = Record<string, unknown>;

function rowsOf(data: unknown): Row[] {
  if (Array.isArray(data)) return data as Row[];
  if (data && typeof data === "object" && Array.isArray((data as any).data)) {
    return (data as any).data as Row[];
  }
  return [];
}

export default function ForecastsPage() {
  const predictions = useApi<Row[]>("/climatepulse/predictions");
  const demand = useApi<Row[]>("/climatewater/demand-forecasts");
  const predictRows = rowsOf(predictions.data);
  const demandRows = rowsOf(demand.data);

  return (
    <AnalyticsGate>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-bold">Forecast reports</h1>
          <p className="text-sm text-white/60">
            Climate predictions and water demand forecasts recorded for this tenant.
          </p>
        </header>
        <div className="card">
          <p className="card-title">Combined forecast series</p>
          <ForecastChart />
        </div>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Climate predictions ({predictRows.length})</h2>
          {predictions.loading && <p className="text-sm text-white/60">Loading…</p>}
          {predictions.error && <p className="card text-sm text-amber-100">{predictions.error}</p>}
          {!predictions.loading && predictRows.length === 0 && (
            <p className="card text-sm text-white/60">No climate predictions yet.</p>
          )}
          {predictRows.length > 0 && (
            <div className="overflow-x-auto card p-0">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/50">
                    <th className="px-4 py-3">Hazard</th>
                    <th className="px-4 py-3">County</th>
                    <th className="px-4 py-3">Score</th>
                    <th className="px-4 py-3">Window</th>
                  </tr>
                </thead>
                <tbody>
                  {predictRows.slice(0, 50).map((row, index) => (
                    <tr key={String(row.id ?? index)} className="border-b border-white/5">
                      <td className="px-4 py-3">{String(row.hazard ?? "—")}</td>
                      <td className="px-4 py-3 text-white/70">{String(row.county ?? "—")}</td>
                      <td className="px-4 py-3 text-white/70">{String(row.score ?? "—")}</td>
                      <td className="px-4 py-3 text-white/50">
                        {row.validFrom ? new Date(String(row.validFrom)).toLocaleDateString() : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Water demand forecasts ({demandRows.length})</h2>
          {demand.loading && <p className="text-sm text-white/60">Loading…</p>}
          {demand.error && <p className="card text-sm text-amber-100">{demand.error}</p>}
          {!demand.loading && demandRows.length === 0 && (
            <p className="card text-sm text-white/60">No water demand forecasts yet.</p>
          )}
          {demandRows.length > 0 && (
            <div className="overflow-x-auto card p-0">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/50">
                    <th className="px-4 py-3">County</th>
                    <th className="px-4 py-3">Demand</th>
                    <th className="px-4 py-3">Unit</th>
                    <th className="px-4 py-3">Period</th>
                  </tr>
                </thead>
                <tbody>
                  {demandRows.slice(0, 50).map((row, index) => (
                    <tr key={String(row.id ?? index)} className="border-b border-white/5">
                      <td className="px-4 py-3">{String(row.county ?? "—")}</td>
                      <td className="px-4 py-3 text-white/70">{String(row.demand ?? row.value ?? "—")}</td>
                      <td className="px-4 py-3 text-white/50">{String(row.unit ?? "m³")}</td>
                      <td className="px-4 py-3 text-white/50">{String(row.period ?? "—")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </AnalyticsGate>
  );
}
