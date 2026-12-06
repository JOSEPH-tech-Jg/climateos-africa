"use client";

import { useApi } from "@/lib/use-api";
import { isOperator, useSession } from "@/lib/session";

type AuditEntry = {
  id: string;
  action?: string;
  entity?: string;
  entityId?: string;
  actorEmail?: string;
  createdAt?: string;
};

export default function AuditPage() {
  const { user, loading } = useSession();
  const allowed = Boolean(user && user.role === "admin");
  const { data, loading: busy, error, reload } = useApi<AuditEntry[]>(allowed ? "/system/audit-logs" : null);

  if (loading) return <p className="text-white/60">Checking your session…</p>;
  if (!user) return <p className="card text-sm">Sign in from the sidebar to view the audit log.</p>;
  if (!allowed) {
    return (
      <p className="card text-sm">
        Audit logs are restricted to the <span className="pill">admin</span> role. Your role is{" "}
        <span className="pill">{user.role}</span>.
      </p>
    );
  }

  const rows = Array.isArray(data) ? data : [];

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Audit log</h1>
          <p className="text-sm text-white/60">The most recent 200 writes in this tenant.</p>
        </div>
        <button type="button" className="btn" onClick={() => void reload()}>
          Refresh
        </button>
      </header>
      {busy && <p className="text-sm text-white/60">Loading audit entries…</p>}
      {error && <p className="card text-sm text-amber-100">{error}</p>}
      {!busy && !error && rows.length === 0 && (
        <p className="card text-sm text-white/60">No audit entries yet.</p>
      )}
      {rows.length > 0 && (
        <div className="overflow-x-auto card p-0">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/50">
                <th className="px-4 py-3">When</th>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Entity</th>
                <th className="px-4 py-3">Actor</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((entry) => (
                <tr key={entry.id} className="border-b border-white/5">
                  <td className="px-4 py-3 text-white/50">
                    {entry.createdAt ? new Date(entry.createdAt).toLocaleString() : "—"}
                  </td>
                  <td className="px-4 py-3 font-medium">{entry.action ?? "write"}</td>
                  <td className="px-4 py-3 text-white/70">
                    {entry.entity ?? "record"} {entry.entityId ? `· ${entry.entityId.slice(0, 10)}` : ""}
                  </td>
                  <td className="px-4 py-3 text-white/50">{entry.actorEmail ?? "system"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
