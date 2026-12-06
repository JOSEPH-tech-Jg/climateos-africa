"use client";

import { useMemo } from "react";
import { GovGate } from "@/components/GovGate";
import { useApi } from "@/lib/use-api";

type Row = Record<string, unknown>;

export default function RankingsPage() {
  const { data, loading, error, reload } = useApi<Row[]>("/climategov/county/resilience-score");
  const rows = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    return [...list].sort((a, b) => Number(b.score ?? 0) - Number(a.score ?? 0));
  }, [data]);

  return (
    <GovGate>
      <div className="space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">County rankings</h1>
            <p className="text-sm text-white/60">Resilience score, highest first.</p>
          </div>
          <button type="button" className="btn" onClick={() => void reload()}>
            Refresh
          </button>
        </header>
        {loading && <p className="text-sm text-white/60">Loading rankings…</p>}
        {error && <p className="card text-sm text-amber-100">{error}</p>}
        {!loading && !error && rows.length === 0 && (
          <p className="card text-sm text-white/60">No county resilience scores yet.</p>
        )}
        {rows.length > 0 && (
          <ol className="space-y-2">
            {rows.map((row, index) => {
              const score = Number(row.score ?? 0);
              return (
                <li key={String(row.id ?? index)} className="card flex items-center gap-4">
                  <span className="w-8 text-center text-xl font-bold text-white/40">{index + 1}</span>
                  <div className="flex-1">
                    <p className="font-semibold">{String(row.county ?? "County")}</p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#E9C46A]"
                        style={{ width: `${Math.max(0, Math.min(100, score))}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-lg font-bold">{score.toFixed(0)}</span>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </GovGate>
  );
}
