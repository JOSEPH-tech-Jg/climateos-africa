"use client";

import { useApi } from "@/lib/use-api";

export type Column = { key: string; label: string; format?: "number" | "date" | "currency" };

export function RecordTable({
  endpoint,
  columns,
  empty,
}: {
  endpoint: string;
  columns: Column[];
  empty: string;
}) {
  const { data, loading, error, reload } = useApi<unknown[]>(endpoint);
  const rows = Array.isArray(data)
    ? (data as Record<string, unknown>[])
    : data && typeof data === "object" && Array.isArray((data as any).data)
      ? ((data as any).data as Record<string, unknown>[])
      : [];

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <button type="button" className="btn" onClick={() => void reload()}>
          Refresh
        </button>
      </div>
      {loading && <p className="text-sm text-white/60">Loading…</p>}
      {error && <p className="card text-sm text-amber-100">{error}</p>}
      {!loading && !error && rows.length === 0 && <p className="card text-sm text-white/60">{empty}</p>}
      {rows.length > 0 && (
        <div className="overflow-x-auto card p-0">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/50">
                {columns.map((column) => (
                  <th key={column.key} className="px-4 py-3">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 100).map((row, index) => (
                <tr key={String(row.id ?? index)} className="border-b border-white/5">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-white/75">
                      {format(row[column.key], column.format)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function format(value: unknown, kind?: Column["format"]) {
  if (value === null || value === undefined || value === "") return "—";
  if (kind === "date") {
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString();
  }
  if (kind === "number") return Number(value).toLocaleString();
  if (kind === "currency") return Number(value).toLocaleString(undefined, { maximumFractionDigits: 0 });
  return String(value);
}

export function MetricCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="card">
      <p className="card-title">{label}</p>
      <p className="metric">{value}</p>
      {hint && <p className="mt-1 text-xs text-white/40">{hint}</p>}
    </div>
  );
}
