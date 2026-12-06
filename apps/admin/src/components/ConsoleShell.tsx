"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "@/lib/session";

const NAV = [
  { href: "/", label: "Overview" },
  { href: "/farmers", label: "Farmers" },
  { href: "/audit", label: "Audit log" },
  { href: "/exports", label: "Exports" },
  { href: "/tenants", label: "Tenants" },
];

export function ConsoleShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading, signOut } = useSession();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-white/10 bg-black/20 p-4 lg:border-b-0 lg:border-r">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">ClimateOS</p>
          <p className="font-semibold">Operations Console</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Console navigation">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link whitespace-nowrap ${active ? "bg-white/10 text-white" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-6 border-t border-white/10 pt-4 text-xs text-white/60">
          {loading ? (
            <p>Checking session…</p>
          ) : user ? (
            <div className="space-y-2">
              <p className="text-white/80">{user.fullName ?? user.email}</p>
              <p className="pill">{user.role}</p>
              <button type="button" className="btn w-full" onClick={() => void signOut()}>
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn w-full">
              Operator sign in
            </Link>
          )}
        </div>
      </aside>
      <main className="p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
