"use client";

import { GovGate } from "@/components/GovGate";
import { RecordTable } from "@/components/RecordTable";

export default function NationalClimatePage() {
  return (
    <GovGate>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-bold">National climate dashboard</h1>
          <p className="text-sm text-white/60">National climate position and county climate scores.</p>
        </header>
        <section>
          <h2 className="mb-2 text-lg font-semibold">National climate records</h2>
          <RecordTable
            endpoint="/climategov/national/climate"
            columns={[
              { key: "period", label: "Period" },
              { key: "temperatureAnomaly", label: "Temp anomaly", format: "number" },
              { key: "rainfallAnomaly", label: "Rain anomaly", format: "number" },
              { key: "summary", label: "Summary" },
              { key: "createdAt", label: "Recorded", format: "date" },
            ]}
            empty="No national climate records yet."
          />
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">County climate scores</h2>
          <RecordTable
            endpoint="/climategov/county/climate-score"
            columns={[
              { key: "county", label: "County" },
              { key: "score", label: "Climate score", format: "number" },
              { key: "createdAt", label: "Updated", format: "date" },
            ]}
            empty="No county climate scores yet."
          />
        </section>
      </div>
    </GovGate>
  );
}
