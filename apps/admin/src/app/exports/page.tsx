"use client";

import { isOperator, useSession } from "@/lib/session";

const ENTITIES = [
  { id: "farmers", label: "Farmers", description: "Registry and contact fields" },
  { id: "alerts", label: "Alerts", description: "ClimatePulse alerts and advisories" },
  { id: "loans", label: "Loan applications", description: "ClimateFinance loan book" },
  { id: "listings", label: "Market listings", description: "ClimateMarket supply" },
];

export default function ExportsPage() {
  const { user, loading } = useSession();
  const allowed = isOperator(user);

  if (loading) return <p className="text-white/60">Checking your session…</p>;
  if (!user) return <p className="card text-sm">Sign in from the sidebar to export data.</p>;
  if (!allowed) return <p className="card text-sm">Operator access required for exports.</p>;

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">Data exports</h1>
        <p className="text-sm text-white/60">
          CSV exports are produced by the platform API and capped at 5,000 rows per entity.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {ENTITIES.map((entity) => (
          <div key={entity.id} className="card">
            <p className="card-title">{entity.label}</p>
            <p className="mt-1 text-sm text-white/60">{entity.description}</p>
            <a className="btn mt-4" href={`/api/system/export?entity=${entity.id}`} download>
              Download CSV
            </a>
          </div>
        ))}
      </div>
      <div className="card">
        <p className="card-title">PDF and Excel</p>
        <p className="mt-1 text-sm text-white/60">
          The reporting service exposes PDF (`POST /exports/pdf`) and Excel
          (`GET /exports/excel`) exporters. The analytics app renders the same data as browser
          reports and downloads.
        </p>
      </div>
    </div>
  );
}
