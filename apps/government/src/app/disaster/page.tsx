"use client";

import { GovGate } from "@/components/GovGate";
import { RecordTable } from "@/components/RecordTable";

export default function DisasterPage() {
  return (
    <GovGate>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-bold">Disaster response</h1>
          <p className="text-sm text-white/60">
            Emergency plans, escalation levels and activation status.
          </p>
        </header>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Emergency plans</h2>
          <RecordTable
            endpoint="/climategov/emergency-plans"
            columns={[
              { key: "county", label: "County" },
              { key: "hazard", label: "Hazard" },
              { key: "level", label: "Level" },
              { key: "status", label: "Status" },
              { key: "summary", label: "Plan" },
              { key: "createdAt", label: "Created", format: "date" },
            ]}
            empty="No emergency plans yet."
          />
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Policy simulations</h2>
          <RecordTable
            endpoint="/climategov/policy-simulations"
            columns={[
              { key: "policy", label: "Policy" },
              { key: "scenario", label: "Scenario" },
              { key: "outcome", label: "Outcome" },
              { key: "createdAt", label: "Run", format: "date" },
            ]}
            empty="No policy simulations yet."
          />
        </section>
      </div>
    </GovGate>
  );
}
