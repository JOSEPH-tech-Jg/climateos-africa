"use client";

import { GovGate } from "@/components/GovGate";
import { RecordTable } from "@/components/RecordTable";

export default function RisksPage() {
  return (
    <GovGate>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-bold">Climate risks</h1>
          <p className="text-sm text-white/60">
            National risk register, adaptation plans and economic impact forecasts.
          </p>
        </header>
        <section>
          <h2 className="mb-2 text-lg font-semibold">National risk register</h2>
          <RecordTable
            endpoint="/climategov/national/risk"
            columns={[
              { key: "hazard", label: "Hazard" },
              { key: "score", label: "Risk score", format: "number" },
              { key: "severity", label: "Severity" },
              { key: "summary", label: "Summary" },
              { key: "createdAt", label: "Recorded", format: "date" },
            ]}
            empty="No national risk records yet."
          />
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Adaptation plans</h2>
          <RecordTable
            endpoint="/climategov/adaptation-plans"
            columns={[
              { key: "county", label: "County" },
              { key: "title", label: "Plan" },
              { key: "status", label: "Status" },
              { key: "createdAt", label: "Created", format: "date" },
            ]}
            empty="No adaptation plans yet."
          />
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Economic impact forecasts</h2>
          <RecordTable
            endpoint="/climategov/economic-impact-forecasts"
            columns={[
              { key: "county", label: "County" },
              { key: "gdpImpact", label: "GDP impact", format: "number" },
              { key: "summary", label: "Summary" },
              { key: "createdAt", label: "Forecast", format: "date" },
            ]}
            empty="No economic impact forecasts yet."
          />
        </section>
      </div>
    </GovGate>
  );
}
