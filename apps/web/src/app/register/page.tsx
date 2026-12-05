"use client";

import { useEffect, useState } from "react";
import { Home, MapPin, Sprout, User, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { inter } from "@/app/fonts";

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
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [county, setCounty] = useState("Kiambu");
  const [crop, setCrop] = useState("Maize");
  const [size, setSize] = useState("2");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please add your name and phone number so we can reach you.");
      return;
    }
    const profile = {
      name: name.trim(),
      phone: phone.trim(),
      county,
      crop,
      farmSizeHa: Number(size) || 1,
      createdAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem("climateos:farmer", JSON.stringify(profile));
    } catch {
      /* storage may be blocked */
    }
    window.location.href = "/";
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
          ClimateOS · Africa
        </p>
        <h1 className="headline-section mb-2">Join the Living Land.</h1>
        <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/85">
          Register as a farmer in two minutes. You will get weather alerts, crop
          advice, loans and buyers for your harvest — even when you are offline.
        </p>

        <form onSubmit={submit} className="glass-card !p-5 sm:!p-7">
          {error && (
            <p className="mb-4 rounded-xl border border-[#FF7A6B]/50 bg-[#FF7A6B]/15 p-3 text-sm text-[#FFD9D4]" role="alert">
              {error}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" /> Full name
              </Label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="e.g. Wanjiku Kamau"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" /> Phone (M-Pesa)
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+254 7xx xxx xxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="county" className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" /> County
              </Label>
              <select
                id="county"
                name="county"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="min-h-[44px] w-full rounded-2xl border border-white/25 bg-[#241A52] px-3.5 py-2 text-sm text-white"
              >
                {COUNTIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="crop" className="flex items-center gap-2">
                <Sprout className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" /> Main crop
              </Label>
              <select
                id="crop"
                name="crop"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="min-h-[44px] w-full rounded-2xl border border-white/25 bg-[#241A52] px-3.5 py-2 text-sm text-white"
              >
                {CROPS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="size" className="flex items-center gap-2">
                <Home className="h-4 w-4 text-[#FFD58A]" aria-hidden="true" /> Farm size (hectares)
              </Label>
              <Input
                id="size"
                name="size"
                type="number"
                min="0.1"
                step="0.1"
                inputMode="decimal"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="pill-btn primary flex-1" disabled={!ready}>
              Create my farm account
            </button>
            <a href="/" className="pill-btn text-center">
              Continue as guest
            </a>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-white/60">
            By continuing you agree to share your farm location for climate alerts.
            Your data stays on your phone when you are offline.
          </p>
        </form>

        <p className="mt-6 text-sm text-white/75">
          Already registered?{" "}
          <a href="/login" className="font-semibold text-[#FFE2A8] underline">
            Sign in
          </a>
        </p>
      </main>
    </div>
  );
}
