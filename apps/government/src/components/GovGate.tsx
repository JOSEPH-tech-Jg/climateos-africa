"use client";

import Link from "next/link";
import { useSession } from "@/lib/session";

const ROLES = ["government", "admin", "analyst"];

export function GovGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useSession();

  if (loading) return <p className="text-white/60">Checking your session…</p>;
  if (!user) {
    return (
      <section className="card max-w-xl">
        <h1 className="text-2xl font-bold">Government Command Center</h1>
        <p className="mt-2 text-sm text-white/60">
          Government, county and analyst accounts can open the command center.
        </p>
        <Link href="/login" className="btn mt-4">
          Sign in
        </Link>
      </section>
    );
  }
  if (!ROLES.includes(user.role)) {
    return (
      <section className="card max-w-xl">
        <h1 className="text-2xl font-bold">Government access required</h1>
        <p className="mt-2 text-sm text-white/60">
          Your role is <span className="pill">{user.role}</span>. Ask an administrator for a
          government or analyst role.
        </p>
      </section>
    );
  }
  return <>{children}</>;
}
