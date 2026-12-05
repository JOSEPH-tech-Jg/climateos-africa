"use client";

import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter your email and password to continue.");
      return;
    }
    try {
      const existing = window.localStorage.getItem("climateos:farmer");
      if (!existing) {
        window.localStorage.setItem(
          "climateos:farmer",
          JSON.stringify({
            name: email.split("@")[0] || "Farmer",
            county: "Nairobi",
            crop: "Maize",
            farmSizeHa: 2,
          }),
        );
      }
    } catch {
      /* ignore */
    }
    window.location.href = "/";
  };

  return (
    <div className="relative min-h-screen">
      <div
        className="fixed inset-0 z-0"
        data-moment="next"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(160deg, var(--scene-sky-start) 0%, var(--scene-sky-mid) 55%, var(--scene-sky-end) 100%)",
        }}
      >
        <div className="scene-scrim" />
      </div>

      <main
        id="main-content"
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-10"
      >
        <div className="glass-card !p-6 sm:!p-8">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#FFE2A8] text-lg font-bold text-[#1B1030]">
              C
            </div>
            <h1 className="font-display text-2xl font-bold text-white">Sign in</h1>
            <p className="mt-1 text-sm text-white/70">Welcome back to the Living Land</p>
          </div>

          {error && (
            <p className="mb-4 rounded-xl border border-[#FF7A6B]/50 bg-[#FF7A6B]/15 p-3 text-sm text-[#FFD9D4]" role="alert">
              {error}
            </p>
          )}

          <form className="space-y-4" onSubmit={submit}>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" /> Email address
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" /> Password
              </Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-white/75">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border border-white/40 bg-transparent" />
                <span>Remember me</span>
              </label>
              <a href="/register" className="text-[#FFE2A8] underline">
                Need an account?
              </a>
            </div>
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-white/70">
            New farmer?{" "}
            <a href="/register" className="font-semibold text-[#FFE2A8] underline">
              Create a free account
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
