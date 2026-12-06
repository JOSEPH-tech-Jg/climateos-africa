"use client";

import { GovGate } from "@/components/GovGate";
import { MetricCard, RecordTable } from "@/components/RecordTable";
import { useApi } from "@/lib/use-api";

type Row = Record<string, unknown>;

export default function FoodSecurityPage() {
  const national = useApi<Row[]>("/climategov/national/food-security");
  const county = useApi<Row[]>("/climategov/county/food-security");
  const nationalRows = Array.isArray(national.data) ? national.data : [];
  const countyRows = Array.isArray(county.data) ? county.data : [];
  const latest = nationalRows[0] ?? {};
  const avg =
    countyRows.length > 0
      ? Math.round(
          countyRows.reduce((sum, row) => sum + Number(row.score ?? 0), 0) / countyRows.length,
        )
      : 0;

  return (
    <GovGate>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-bold">National food security dashboard</h1>
          <p className="text-sm text-white/60">Aggregate county food-security position.</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-3">
          <MetricCard label="National reports" value={String(nationalRows.length)} hint="Stored national assessments" />
          <MetricCard label="County reports" value={String(countyRows.length)} hint="County-level coverage" />
          <MetricCard label="Average county score" value={avg ? String(avg) : "—"} hint="Latest recorded score" />
        </div>
        <section>
          <h2 className="mb-2 text-lg font-semibold">National assessment</h2>
          <p className="mb-3 text-sm text-white/50">
            {typeof latest.summary === "string" ? latest.summary : "No national summary recorded."}
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">County food security</h2>
          <RecordTable
            endpoint="/climategov/county/food-security"
            columns={[
              { key: "county", label: "County" },
              { key: "score", label: "Score", format: "number" },
              { key: "severity", label: "Severity" },
              { key: "summary", label: "Summary" },
              { key: "createdAt", label: "Recorded", format: "date" },
            ]}
            empty="No county food-security records yet."
          />
        </section>
      </div>
    </GovGate>
  );
}
