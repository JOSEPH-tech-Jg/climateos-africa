"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, errorMessage } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function RequestDemoPage() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [country, setCountry] = useState("KE");
  const [role, setRole] = useState("government");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || organization.trim().length < 2) {
      setError(t("demo.error"));
      return;
    }
    setStatus("sending");
    try {
      await api.post("/system/demo-requests", {
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim(),
        country,
        role,
        message: message.trim() || undefined,
      });
      setStatus("sent");
    } catch (caught) {
      setStatus("idle");
      setError(errorMessage(caught));
    }
  };

  return (
    <div className="bg-background text-primary-foreground min-h-screen flex items-center justify-center px-4" id="main-content">
      <div className="max-w-lg glass-card p-8 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-lg font-bold mb-3">
            C
          </div>
          <h2 className="text-2xl font-bold text-primary-foreground">{t("demo.title")}</h2>
          <p className="text-sm text-muted-foreground">{t("demo.subtitle")}</p>
        </div>

        {status === "sent" && (
          <div className="space-y-4">
            <p className="rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-3 text-sm text-emerald-100" role="status">
              {t("demo.success")}
            </p>
            <a href="/" className="pill-btn primary block text-center">
              {t("console.backHome")}
            </a>
          </div>
        )}

        {status !== "sent" && (
          <form className="space-y-4" onSubmit={submit} noValidate>
            {error && (
              <p className="rounded-xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-100" role="alert">
                {error}
              </p>
            )}
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-name" className="text-sm font-medium text-primary-foreground">
                {t("demo.name")}
              </label>
              <Input
                id="demo-name"
                autoComplete="name"
                placeholder="John Doe"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-email" className="text-sm font-medium text-primary-foreground">
                {t("demo.email")}
              </label>
              <Input
                id="demo-email"
                type="email"
                autoComplete="email"
                placeholder="john@organization.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-organization" className="text-sm font-medium text-primary-foreground">
                {t("demo.organization")}
              </label>
              <Input
                id="demo-organization"
                autoComplete="organization"
                placeholder="Your organization name"
                value={organization}
                onChange={(event) => setOrganization(event.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-country" className="text-sm font-medium text-primary-foreground">
                {t("demo.country")}
              </label>
              <select
                id="demo-country"
                className="input-field min-h-[44px]"
                value={country}
                onChange={(event) => setCountry(event.target.value)}
              >
                <option value="KE">Kenya</option>
                <option value="UG">Uganda</option>
                <option value="TZ">Tanzania</option>
                <option value="RW">Rwanda</option>
                <option value="ET">Ethiopia</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-usecase" className="text-sm font-medium text-primary-foreground">
                {t("demo.usecase")}
              </label>
              <select
                id="demo-usecase"
                className="input-field min-h-[44px]"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="government">Government Agency</option>
                <option value="ngo">NGO</option>
                <option value="bank">Bank / Financial Institution</option>
                <option value="insurer">Insurance Company</option>
                <option value="agribusiness">Agribusiness</option>
                <option value="cooperative">Cooperative</option>
                <option value="farmer">Farmer</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-details" className="text-sm font-medium text-primary-foreground">
                {t("demo.details")}
              </label>
              <textarea
                id="demo-details"
                className="input-field h-24"
                placeholder="Tell us about your needs..."
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3"
              disabled={status === "sending"}
            >
              {status === "sending" ? t("demo.sending") : t("demo.send")}
            </Button>
          </form>
        )}

        <div className="mt-8 text-xs text-muted-foreground text-center">
          ClimateOS Africa - Building climate resilience across Africa
        </div>
      </div>
    </div>
  );
}
