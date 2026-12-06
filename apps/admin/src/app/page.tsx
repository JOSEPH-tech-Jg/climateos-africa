"use client";

import Link from "next/link";
import { useApi } from "@/lib/use-api";
import { isOperator, useSession } from "@/lib/session";

type Summary = {
  tenantId: string;
  farmers: number;
  farms: number;
  alerts: number;
  loans: number;
  policies: number;
  listings: number;
  notifications: number;
  generatedAt: string;
};

const CARDS: Array<{ key: keyof Summary; label: string; href: string }> = [
  { key: "farmers", label: "Farmers", href: "/farmers" },
  { key: "farms", label: "Farms", href: "/farmers" },
  { key: "alerts", label: "Alerts", href: "/audit" },
  { key: "loans", label: "Loan applications", href: "/exports" },
  { key: "policies", label: "Insurance policies", href: "/exports" },
  { key: "listings", label: "Market listings", href: "/exports" },
  { key: "notifications", label: "Notifications", href: "/audit" },
];

export default function OverviewPage() {
  const { user, loading } = useSession();
  const allowed = isOperator(user);
  const { data, loading: busy, error, reload } = useApi<Summary>(allowed ? "/system/summary" : null);

  if (loading) return <p className="text-white/60">Checking your session…</p>;

  if (!user) {
    return (
      <section className="card max-w-xl">
        <h1 className="text-2xl font-bold">Operations Console</h1>
        <p className="mt-2 text-sm text-white/60">
          This console is for County, Government, Analyst, Lender and Insurer operators.
        </p>
        <Link href="/login" className="btn mt-4">
          Sign in
        </Link>
      </section>
    );
  }

  if (!allowed) {
    return (
      <section className="card max-w-xl">
        <h1 className="text-2xl font-bold">Operator access required</h1>
        <p className="mt-2 text-sm text-white/60">
          This account has the <span className="pill">{user.role}</span> role and cannot open the
          operations console. Ask an administrator to grant an operator role.
        </p>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">Tenant</p>
          <h1 className="text-2xl font-bold">Operations overview</h1>
          <p className="text-xs text-white/50">{data?.tenantId ?? user.tenantId}</p>
        </div>
        <button type="button" className="btn" onClick={() => void reload()}>
          Refresh
        </button>
      </header>

      {busy && <p className="text-sm text-white/60">Loading tenant activity…</p>}
      {error && (
        <p className="card border-amber-400/40 text-sm text-amber-100" role="alert">
          {error}
        </p>
      )}

      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {CARDS.map((card) => (
              <Link key={card.key} href={card.href} className="card transition hover:border-white/30">
                <p className="card-title">{card.label}</p>
                <p className="metric">{Number(data[card.key]).toLocaleString()}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs text-white/40">
            Generated {new Date(data.generatedAt).toLocaleString()} · every count is tenant-scoped.
          </p>
        </>
      )}
    </div>
  );
}
