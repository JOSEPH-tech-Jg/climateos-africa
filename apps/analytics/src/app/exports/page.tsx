"use client";

import { useState } from "react";
import { AnalyticsGate } from "@/components/AnalyticsGate";

const REPORTING_URL =
  process.env.NEXT_PUBLIC_REPORTING_URL?.replace(/\/$/, "") || "http://localhost:8008";

const ENTITIES = ["farmers", "alerts", "loans", "listings"];

export default function ExportsPage() {
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const downloadPdf = async () => {
    setStatus("Rendering PDF…");
    setError(null);
    try {
      const response = await fetch(`${REPORTING_URL}/exports/pdf`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "ClimateOS tenant report" }),
      });
      if (!response.ok) throw new Error(`Reporting service returned ${response.status}`);
      const payload = await response.json();
      const bytes = Uint8Array.from(atob(payload.bytes), (char) => char.charCodeAt(0));
      const blob = new Blob([bytes], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "climateos-report.pdf";
      link.click();
      URL.revokeObjectURL(link.href);
      setStatus("PDF downloaded.");
    } catch (caught) {
      setStatus(null);
      setError(caught instanceof Error ? caught.message : "PDF export failed");
    }
  };

  const downloadExcel = async () => {
    setStatus("Preparing Excel export…");
    setError(null);
    try {
      const response = await fetch(`${REPORTING_URL}/exports/excel`);
      if (!response.ok) throw new Error(`Reporting service returned ${response.status}`);
      const payload = await response.json();
      const blob = new Blob([payload.csv], { type: "text/csv" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "climateos-report.csv";
      link.click();
      URL.revokeObjectURL(link.href);
      setStatus("Excel-compatible CSV downloaded.");
    } catch (caught) {
      setStatus(null);
      setError(caught instanceof Error ? caught.message : "Excel export failed");
    }
  };

  return (
    <AnalyticsGate>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-bold">Exports</h1>
          <p className="text-sm text-white/60">
            Platform CSV exports plus the reporting service PDF and Excel exporters.
          </p>
        </header>

        <section className="card">
          <p className="card-title">Platform CSV</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ENTITIES.map((entity) => (
              <a key={entity} className="btn" href={`/api/system/export?entity=${entity}`} download>
                {entity}.csv
              </a>
            ))}
          </div>
        </section>

        <section className="card">
          <p className="card-title">Reporting service</p>
          <p className="mt-1 text-sm text-white/60">
            Target <code>{REPORTING_URL}</code>. Start it with{" "}
            <code>npm run start --workspace=@climateos/reporting-service</code>.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn" onClick={() => void downloadPdf()}>
              Export PDF
            </button>
            <button type="button" className="btn" onClick={() => void downloadExcel()}>
              Export Excel
            </button>
          </div>
          {status && <p className="mt-3 text-sm text-emerald-200">{status}</p>}
          {error && <p className="mt-3 text-sm text-amber-200">{error}</p>}
        </section>
      </div>
    </AnalyticsGate>
  );
}
