"use client";

import { useApi } from "@/lib/use-api";
import { isOperator, useSession } from "@/lib/session";

type Farm = {
  id: string;
  name: string;
  county: string;
  areaHa?: number;
  createdAt?: string;
};

export default function FarmersPage() {
  const { user, loading } = useSession();
  const allowed = isOperator(user);
  const { data, loading: busy, error, reload } = useApi<Farm[]>(allowed ? "/climateshield/farms" : null);

  if (loading) return <p className="text-white/60">Checking your session…</p>;
  if (!user) return <p className="card text-sm">Sign in from the sidebar to view farms.</p>;
  if (!allowed) return <p className="card text-sm">Operator access required.</p>;

  const rows = Array.isArray(data) ? data : [];

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Farm registry</h1>
          <p className="text-sm text-white/60">Tenant-scoped farms and plots.</p>
        </div>
        <button type="button" className="btn" onClick={() => void reload()}>
          Refresh
        </button>
      </header>
      {busy && <p className="text-sm text-white/60">Loading farms…</p>}
      {error && <p className="card text-sm text-amber-100">{error}</p>}
      {!busy && !error && rows.length === 0 && (
        <p className="card text-sm text-white/60">No farms registered in this tenant yet.</p>
      )}
      {rows.length > 0 && (
        <div className="overflow-x-auto card p-0">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/50">
                <th className="px-4 py-3">Farm</th>
                <th className="px-4 py-3">County</th>
                <th className="px-4 py-3">Area (ha)</th>
                <th className="px-4 py-3">Added</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((farm) => (
                <tr key={farm.id} className="border-b border-white/5">
                  <td className="px-4 py-3 font-medium">{farm.name}</td>
                  <td className="px-4 py-3 text-white/70">{farm.county}</td>
                  <td className="px-4 py-3 text-white/70">{farm.areaHa ?? "—"}</td>
                  <td className="px-4 py-3 text-white/50">
                    {farm.createdAt ? new Date(farm.createdAt).toLocaleDateString() : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
