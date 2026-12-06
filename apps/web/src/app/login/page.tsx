"use client";

import { useState } from "react";
import { Mail, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth, errorMessage } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

export default function LoginPage() {
  const { t } = useI18n();
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!identifier.trim() || !password) {
      setError(t("auth.errorFallback"));
      return;
    }
    setSubmitting(true);
    try {
      await login(identifier.trim(), password, mfaCode.trim() || undefined);
      window.location.href = "/";
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setSubmitting(false);
    }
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
            <h1 className="font-display text-2xl font-bold text-white">
              {t("auth.signIn")}
            </h1>
            <p className="mt-1 text-sm text-white/70">{t("auth.welcomeBack")}</p>
          </div>

          {error && (
            <p
              className="mb-4 rounded-xl border border-[#FF7A6B]/50 bg-[#FF7A6B]/15 p-3 text-sm text-[#FFD9D4]"
              role="alert"
            >
              {error}
            </p>
          )}

          <form className="space-y-4" onSubmit={submit} noValidate>
            <div className="flex flex-col gap-2">
              <Label htmlFor="identifier" className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                {t("auth.emailOrPhone")}
              </Label>
              <Input
                id="identifier"
                name="identifier"
                type="text"
                autoComplete="username"
                inputMode="email"
                placeholder={t("auth.identifierPlaceholder")}
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                {t("auth.password")}
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder={t("auth.passwordPlaceholder")}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            <details className="rounded-xl border border-white/15 bg-white/5 p-3">
              <summary className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-white/85">
                <ShieldCheck className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />
                {t("auth.mfa")}
              </summary>
              <p className="mt-1 text-xs text-white/60">{t("auth.mfaHint")}</p>
              <div className="mt-2 flex flex-col gap-2">
                <Label htmlFor="mfaCode" className="sr-only">
                  {t("auth.mfa")}
                </Label>
                <Input
                  id="mfaCode"
                  name="mfaCode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={10}
                  placeholder={t("auth.mfaPlaceholder")}
                  value={mfaCode}
                  onChange={(event) => setMfaCode(event.target.value)}
                />
              </div>
            </details>

            <div className="flex items-center justify-between text-xs text-white/75">
              <label className="flex min-h-[44px] items-center gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border border-white/40 bg-transparent"
                />
                <span>{t("auth.remember")}</span>
              </label>
              <a href="/register" className="text-[#FFE2A8] underline">
                {t("auth.needAccount")}
              </a>
            </div>

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? t("auth.signingIn") : t("auth.signIn")}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-white/70">
            {t("auth.newFarmer")}{" "}
            <a href="/register" className="font-semibold text-[#FFE2A8] underline">
              {t("auth.createFree")}
            </a>
          </p>
          <p className="mt-3 text-center">
            <a href="/" className="text-xs text-white/60 underline">
              {t("console.backHome")}
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
