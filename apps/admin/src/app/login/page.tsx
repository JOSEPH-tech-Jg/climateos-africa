"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/lib/session";

export default function LoginPage() {
  const { signIn, error, user } = useSession();
  const router = useRouter();
  const [identifier, setIdentifier] = useState("admin@climateos.africa");
  const [password, setPassword] = useState("AdminDemo2026!");
  const [busy, setBusy] = useState(false);

  if (user) {
    return (
      <section className="card max-w-md">
        <p className="text-sm text-white/70">
          Signed in as <strong>{user.email}</strong>.
        </p>
        <button type="button" className="btn mt-4" onClick={() => router.push("/")}>
          Go to overview
        </button>
      </section>
    );
  }

  return (
    <section className="card max-w-md">
      <h1 className="text-2xl font-bold">Operator sign in</h1>
      <p className="mt-1 text-sm text-white/60">Use an admin, government, analyst, lender or insurer account.</p>
      <form
        className="mt-4 space-y-3"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          const ok = await signIn(identifier, password);
          setBusy(false);
          if (ok) router.push("/");
        }}
      >
        <label className="block text-xs font-semibold text-white/70">
          Email or phone
          <input
            className="input mt-1"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label className="block text-xs font-semibold text-white/70">
          Password
          <input
            className="input mt-1"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error && (
          <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn w-full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="mt-4 text-xs text-white/40">
        Demo operator: admin@climateos.africa / AdminDemo2026!
      </p>
    </section>
  );
}
