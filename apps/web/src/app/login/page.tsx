"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth, errorMessage } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { roleHome, type DemoAccount } from "@/lib/roles";

const REMEMBER_KEY = "climateos:remember";

/**
 * Demo shortcuts are enabled in development, or in a deployment that sets
 * NEXT_PUBLIC_DEMO_MODE=true. They are off by default in production so a
 * pilot build never ships the seeded demo credentials to real users.
 */
const DEMO_MODE =
  process.env.NEXT_PUBLIC_DEMO_MODE === "true" ||
  (process.env.NEXT_PUBLIC_DEMO_MODE === undefined &&
    process.env.NODE_ENV !== "production");

export default function LoginPage() {
  const { t } = useI18n();
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);
  const [demoAccounts, setDemoAccounts] = useState<DemoAccount[]>([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!DEMO_MODE) return;
    let cancelled = false;
    fetch("/api/auth/demo-accounts", { credentials: "include" })
      .then((response) => (response.ok ? response.json() : []))
      .then((rows) => {
        if (!cancelled && Array.isArray(rows)) {
          setDemoAccounts(rows as DemoAccount[]);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(REMEMBER_KEY);
      if (saved) {
        setIdentifier(saved);
        setRemember(true);
      }
    } catch {
      /* storage can be blocked */
    }
  }, []);

  const chooseDemo = (id: string) => {
    const account = demoAccounts.find((entry) => entry.id === id);
    if (!account) return;
    setSelectedDemo(id);
    setIdentifier(account.email);
    setPassword(account.password);
    setMfaCode("");
    setError("");
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!identifier.trim() || !password) {
      setError(t("auth.errorFallback"));
      return;
    }
    setSubmitting(true);
    try {
      const signedIn = await login(identifier.trim(), password, mfaCode.trim() || undefined);
      try {
        if (remember) window.localStorage.setItem(REMEMBER_KEY, identifier.trim());
        else window.localStorage.removeItem(REMEMBER_KEY);
      } catch {
        /* storage can be blocked */
      }
      window.location.href = signedIn.mustChangePassword
        ? "/account/password"
        : roleHome(signedIn.role);
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setSubmitting(false);
    }
  };

  const selected = demoAccounts.find((entry) => entry.id === selectedDemo);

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
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-4 pb-36 pt-10 sm:pb-16"
      >
        <div className="glass-card !p-5 sm:!p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE2A8]">
                {t("brand.name")}
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                {t("auth.signIn")}
              </h1>
              <p className="mt-1 text-sm text-white/70">{t("auth.welcomeBack")}</p>
            </div>
            <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-[#FFE2A8] text-lg font-bold text-[#1B1030]">
              C
            </span>
          </div>

          {DEMO_MODE && demoAccounts.length > 0 && (
          <section
            className="mb-5 rounded-2xl border border-[#FFD58A]/30 bg-[#FFD58A]/[0.07] p-3"
            aria-labelledby="demo-heading"
          >
            <h2 id="demo-heading" className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFE2A8]">
              {t("auth.demoTitle")}
            </h2>
            <p className="mt-1 text-[11px] leading-relaxed text-white/65">{t("auth.demoHint")}</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5" role="group" aria-label={t("auth.demoTitle")}>
              {demoAccounts.map((account) => {
                const active = selectedDemo === account.id;
                return (
                  <button
                    key={account.id}
                    type="button"
                    onClick={() => chooseDemo(account.id)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-xl border px-2 py-1.5 text-[11px] font-semibold leading-tight transition ${
                      active
                        ? "border-[#FFE2A8] bg-[#FFE2A8] text-[#1B1030]"
                        : "border-white/20 bg-white/[0.06] text-white/85 hover:bg-white/15"
                    }`}
                  >
                    {account.label}
                  </button>
                );
              })}
            </div>
            {selected && (
              <p className="mt-2 text-[11px] leading-relaxed text-white/70" role="status">
                <span className="font-semibold text-white">{selected.label}:</span> {selected.summary}.
              </p>
            )}
            <p className="mt-2 text-[10px] leading-relaxed text-white/45">{t("auth.demoNote")}</p>
          </section>
          )}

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
                onChange={(event) => {
                  setIdentifier(event.target.value);
                  setSelectedDemo(null);
                }}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                {t("auth.password")}
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder={t("auth.passwordPlaceholder")}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setSelectedDemo(null);
                  }}
                  className="pr-14"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
                  aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <details className="rounded-xl border border-white/15 bg-white/5 p-3">
              <summary className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-white/85">
                <ShieldCheck className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />
                {t("auth.mfa")}
                <span className="ml-auto text-[10px] font-normal uppercase tracking-wider text-white/45">
                  Optional
                </span>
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

            <div className="flex items-center justify-between gap-3 text-xs text-white/75">
              <label className="flex min-h-[44px] cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="h-4 w-4 flex-none rounded border border-white/40 accent-[#FFE2A8]"
                />
                <span>{t("auth.remember")}</span>
              </label>
              <Link href="/register" className="text-[#FFE2A8] underline">
                {t("auth.needAccount")}
              </Link>
            </div>

            <Button type="submit" className="w-full" size="comfortable" disabled={submitting}>
              {submitting ? t("auth.signingIn") : t("auth.signIn")}
              {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-white/70">
            {t("auth.newFarmer")}{" "}
            <Link href="/register" className="font-semibold text-[#FFE2A8] underline">
              {t("auth.createFree")}
            </Link>
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-white/55">
            <Link href="/" className="underline hover:text-white">
              {t("console.backHome")}
            </Link>
            <Link href="/status" className="underline hover:text-white">
              {t("desk.status")}
            </Link>
            <Link href="/privacy" className="underline hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
