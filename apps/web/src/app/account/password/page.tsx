"use client";

import { useState } from "react";
import Link from "next/link";
import { KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { roleHome } from "@/lib/roles";

const POLICY = /^(?=.*[A-Za-z])(?=.*\d).+$/;

export default function ChangePasswordPage() {
  const { user, loading, refresh } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("The new passwords do not match.");
      return;
    }
    if (newPassword.length < 10 || !POLICY.test(newPassword)) {
      setError("Use at least 10 characters, including a letter and a number.");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/auth/change-password", {
        currentPassword,
        newPassword,
      });
      await refresh();
      window.location.href = user ? roleHome(user.role) : "/";
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main id="main-content" className="mx-auto w-full max-w-md px-4 pb-16 pt-24 sm:px-6">
        <p className="text-sm text-white/70">Checking your session…</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main id="main-content" className="mx-auto w-full max-w-md px-4 pb-16 pt-24 sm:px-6">
        <div className="glass-card !p-6">
          <h1 className="font-display text-2xl font-bold text-white">Set a new password</h1>
          <p className="mt-2 text-sm text-white/70">Sign in first to change your password.</p>
          <Link href="/login" className="pill-btn primary mt-5 inline-flex">
            Sign in
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="mx-auto w-full max-w-md px-4 pb-16 pt-24 sm:px-6">
      <div className="glass-card !p-6">
        <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD58A]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Pilot account
        </p>
        <h1 className="font-display text-2xl font-bold text-white">Set a new password</h1>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          Your account was created with a temporary password. Choose your own
          password to unlock the rest of the platform.
        </p>

        <form className="mt-5 flex flex-col gap-4" onSubmit={submit}>
          <div className="flex flex-col gap-2">
            <Label htmlFor="currentPassword" className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />
              Temporary password
            </Label>
            <Input
              id="currentPassword"
              name="currentPassword"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="newPassword">New password</Label>
            <Input
              id="newPassword"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              minLength={10}
              placeholder="At least 10 characters, with a letter and a number"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="confirmPassword">Confirm new password</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={10}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </div>

          {error && (
            <p
              className="rounded-lg border border-red-400/40 bg-red-400/10 p-2 text-sm text-red-100"
              role="alert"
            >
              {error}
            </p>
          )}

          <Button type="submit" disabled={submitting} className="mt-1">
            {submitting ? "Saving…" : "Save and continue"}
          </Button>
        </form>
      </div>
    </main>
  );
}
