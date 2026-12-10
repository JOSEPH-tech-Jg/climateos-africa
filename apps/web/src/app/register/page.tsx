"use client";

import { useState } from "react";
import { Home, MapPin, Sprout, User, Phone, Mail, Lock, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { inter } from "@/app/fonts";
import { useAuth, errorMessage } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

const COUNTIES = [
  "Nairobi",
  "Kiambu",
  "Nakuru",
  "Kisumu",
  "Machakos",
  "Meru",
  "Uasin Gishu",
  "Turkana",
  "Tana River",
  "Nanyuki",
];

const CROPS = ["Maize", "Beans", "Rice", "Wheat", "Sorghum", "Millet", "Coffee", "Tea", "Mixed farm", "Livestock"];

export default function RegisterPage() {
  const { t, lang } = useI18n();
  const { register, verifyOtp } = useAuth();
  const [step, setStep] = useState<"details" | "otp">("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [county, setCounty] = useState("Kiambu");
  const [crop, setCrop] = useState("Maize");
  const [size, setSize] = useState("2");
  const [consent, setConsent] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [otp, setOtp] = useState("");
  const [devCode, setDevCode] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submitDetails = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim() || !email.trim() || !password) {
      setError(t("auth.errorFallback"));
      return;
    }
    if (password !== confirmPassword) {
      setError(t("register.passwordMismatch"));
      return;
    }
    if (!consent || !acceptedTerms) {
      setError(t("register.consentRequired"));
      return;
    }
    setSubmitting(true);
    try {
      const result = await register({
        fullName: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        county,
        crop,
        farmSizeHa: Number(size) || 1,
        country: "KE",
        language: lang,
        consent,
        acceptedTerms,
      });
      setDevCode(result.devCode ?? null);
      if (result.devCode) setOtp(result.devCode);
      setStep("otp");
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setSubmitting(false);
    }
  };

  const submitOtp = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (otp.trim().length !== 6) {
      setError(t("register.otpCode"));
      return;
    }
    setSubmitting(true);
    try {
      await verifyOtp(phone.trim(), otp.trim(), "verify");
      window.location.href = "/";
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen" style={{ fontFamily: inter.style.fontFamily }}>
      <div
        className="fixed inset-0 z-0"
        data-moment="rain"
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
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-6"
      >
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE2A8]">
          {t("brand.name")}
        </p>
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/70">
          <a href="/login" className="underline hover:text-white">
            {t("register.already")} {t("register.signIn")}
          </a>
          <a href="/" className="underline hover:text-white">
            {t("console.backHome")}
          </a>
        </div>
        <h1 className="headline-section mb-2">{t("register.title")}</h1>
        <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/85">
          {t("register.subtitle")}
        </p>

        {step === "details" ? (
          <form onSubmit={submitDetails} className="glass-card !p-5 sm:!p-7" noValidate>
            {error && (
              <p
                className="mb-4 rounded-xl border border-[#FF7A6B]/50 bg-[#FF7A6B]/15 p-3 text-sm text-[#FFD9D4]"
                role="alert"
              >
                {error}
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                  {t("register.fullName")}
                </Label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. Wanjiku Kamau"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                  {t("register.phone")}
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+254 7xx xxx xxx"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                  {t("register.email")}
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                  {t("register.password")}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    minLength={10}
                    placeholder="At least 10 characters, with a letter and a number"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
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

              <div className="flex flex-col gap-2">
                <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                  {t("register.confirmPassword")}
                </Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={8}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="county" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                  {t("register.county")}
                </Label>
                <select
                  id="county"
                  name="county"
                  value={county}
                  onChange={(event) => setCounty(event.target.value)}
                  className="min-h-[44px] w-full rounded-2xl border border-white/25 bg-[#241A52] px-3.5 py-2 text-sm text-white"
                >
                  {COUNTIES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="crop" className="flex items-center gap-2">
                  <Sprout className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                  {t("register.crop")}
                </Label>
                <select
                  id="crop"
                  name="crop"
                  value={crop}
                  onChange={(event) => setCrop(event.target.value)}
                  className="min-h-[44px] w-full rounded-2xl border border-white/25 bg-[#241A52] px-3.5 py-2 text-sm text-white"
                >
                  {CROPS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="size" className="flex items-center gap-2">
                  <Home className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" />{" "}
                  {t("register.size")}
                </Label>
                <Input
                  id="size"
                  name="size"
                  type="number"
                  min="0.1"
                  step="0.1"
                  inputMode="decimal"
                  value={size}
                  onChange={(event) => setSize(event.target.value)}
                />
              </div>
            </div>

            <div className="mt-5 space-y-3 text-xs text-white/75">
              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 flex-none rounded border border-white/40 accent-[#FFE2A8]"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                />
                <span>{t("register.consent")}</span>
              </label>
              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 flex-none rounded border border-white/40 accent-[#FFE2A8]"
                  checked={acceptedTerms}
                  onChange={(event) => setAcceptedTerms(event.target.checked)}
                />
                <span>{t("register.terms")}</span>
              </label>
              <p className="text-[11px] text-white/50">
                Read the{" "}
                <a href="/terms" className="underline hover:text-white">
                  terms of service
                </a>{" "}
                and{" "}
                <a href="/privacy" className="underline hover:text-white">
                  privacy policy
                </a>
                .
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" className="pill-btn primary flex-1" disabled={submitting}>
                {submitting ? t("action.saving") : t("register.create")}
              </button>
              <a href="/" className="pill-btn text-center">
                {t("register.guest")}
              </a>
            </div>
          </form>
        ) : (
          <form onSubmit={submitOtp} className="glass-card !p-5 sm:!p-7" noValidate>
            <div className="mb-4 text-center">
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#FFE2A8] text-[#1B1030]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-white">
                {t("register.otpTitle")}
              </h2>
              <p className="mt-1 text-sm text-white/70">
                {t("register.otpBody")} <strong className="text-white">{phone}</strong>
              </p>
            </div>

            {devCode && (
              <p className="mb-4 rounded-xl border border-[#FFD58A]/40 bg-[#FFD58A]/10 p-3 text-sm text-[#FFE2A8]">
                {t("register.devCode")}: <strong>{devCode}</strong>
              </p>
            )}

            {error && (
              <p
                className="mb-4 rounded-xl border border-[#FF7A6B]/50 bg-[#FF7A6B]/15 p-3 text-sm text-[#FFD9D4]"
                role="alert"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col gap-2">
              <Label htmlFor="otp">{t("register.otpCode")}</Label>
              <Input
                id="otp"
                name="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
                required
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" className="pill-btn primary flex-1" disabled={submitting}>
                {submitting ? t("register.verifying") : t("register.verify")}
              </button>
              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  setStep("details");
                  setError("");
                  setOtp("");
                }}
              >
                {t("register.changeDetails")}
              </button>
            </div>
          </form>
        )}

        <p className="mt-6 text-sm text-white/75">
          {t("register.already")}{" "}
          <a href="/login" className="font-semibold text-[#FFE2A8] underline">
            {t("register.signIn")}
          </a>
        </p>
      </main>
    </div>
  );
}
