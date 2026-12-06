"use client";

import { GovGate } from "@/components/GovGate";
import { RecordTable } from "@/components/RecordTable";

export default function AllocationPage() {
  return (
    <GovGate>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-bold">Resource allocation</h1>
          <p className="text-sm text-white/60">
            Water, food, seed, livestock and emergency resource allocations by county.
          </p>
        </header>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Allocations</h2>
          <RecordTable
            endpoint="/climategov/resource-allocations"
            columns={[
              { key: "county", label: "County" },
              { key: "resource", label: "Resource" },
              { key: "quantity", label: "Quantity", format: "number" },
              { key: "unit", label: "Unit" },
              { key: "status", label: "Status" },
              { key: "createdAt", label: "Allocated", format: "date" },
            ]}
            empty="No resource allocations yet."
          />
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Humanitarian targeting</h2>
          <RecordTable
            endpoint="/climategov/humanitarian-targets"
            columns={[
              { key: "county", label: "County" },
              { key: "households", label: "Households", format: "number" },
              { key: "vulnerability", label: "Vulnerability" },
              { key: "status", label: "Status" },
              { key: "createdAt", label: "Recorded", format: "date" },
            ]}
            empty="No humanitarian targets yet."
          />
        </section>
      </div>
    </GovGate>
  );
}
