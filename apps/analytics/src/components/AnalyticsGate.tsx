"use client";

import Link from "next/link";
import { useSession } from "@/lib/session";

const ROLES = ["admin", "government", "analyst", "lender", "insurer"];

export function AnalyticsGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useSession();

  if (loading) return <p className="text-white/60">Checking your session…</p>;
  if (!user) {
    return (
      <section className="card max-w-xl">
        <h1 className="text-2xl font-bold">Analytics Platform</h1>
        <p className="mt-2 text-sm text-white/60">Analyst and operator accounts only.</p>
        <Link href="/login" className="btn mt-4">
          Sign in
        </Link>
      </section>
    );
  }
  if (!ROLES.includes(user.role)) {
    return (
      <section className="card max-w-xl">
        <h1 className="text-2xl font-bold">Analyst access required</h1>
        <p className="mt-2 text-sm text-white/60">
          Your role is <span className="pill">{user.role}</span>.
        </p>
      </section>
    );
  }
  return <>{children}</>;
}
