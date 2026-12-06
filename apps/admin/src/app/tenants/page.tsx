"use client";

import { useSession } from "@/lib/session";

export default function TenantsPage() {
  const { user, loading } = useSession();

  if (loading) return <p className="text-white/60">Checking your session…</p>;
  if (!user) return <p className="card text-sm">Sign in from the sidebar to view tenant details.</p>;

  const rows = [
    { label: "Tenant ID", value: user.tenantId },
    { label: "Account", value: user.email },
    { label: "Role", value: user.role },
    { label: "Language", value: user.language ?? "en" },
  ];

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">Tenant and isolation</h1>
        <p className="text-sm text-white/60">
          Tenant isolation is enforced server-side: JWT → <code>@Tenant()</code> → async context →
          Prisma middleware, plus PostgreSQL row-level security.
        </p>
      </header>
      <div className="card">
        <dl className="divide-y divide-white/10">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
              <dt className="text-white/50">{row.label}</dt>
              <dd className="font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="card">
        <p className="card-title">Why new farmers get a tenant</p>
        <p className="mt-1 text-sm text-white/60">
          Registration provisions a personal tenant so no farmer can read another farmer&apos;s
          records. Operators are provisioned into an organisation tenant and can see aggregate
          counts and exports for that tenant only.
        </p>
      </div>
    </div>
  );
}
