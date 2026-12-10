"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Copy,
  Download,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { API_BASE, api, errorMessage } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type Summary = {
  tenantId: string;
  farmers: number;
  farms: number;
  alerts: number;
  loans: number;
  policies: number;
  listings: number;
  notifications: number;
  generatedAt: string;
};

type AuditLog = {
  id: string;
  action: string;
  entity: string;
  entityId?: string | null;
  createdAt: string;
};

type PilotUser = {
  id: string;
  email: string;
  phone?: string | null;
  fullName: string;
  role: string;
  status: string;
  mustChangePassword: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
};

type ProvisionResult = {
  user: PilotUser;
  temporaryPassword: string;
  message: string;
};

const PROVISION_ROLES = [
  "farmer",
  "government",
  "ngo",
  "lender",
  "insurer",
  "carbon_buyer",
  "agribusiness",
  "verifier",
  "analyst",
  "admin",
] as const;

const EMPTY_FORM = {
  fullName: "",
  email: "",
  phone: "",
  role: "farmer",
  county: "",
  crop: "",
};

export default function AdminPage() {
  const { t } = useI18n();
  const { user, loading, isOperator, logout } = useAuth();
  const [exporting, setExporting] = useState<string | null>(null);
  const [exportError, setExportError] = useState("");
  const { data: summary, loading: summaryLoading, error: summaryError, reload } =
    useApi<Summary>(isOperator ? "/system/summary" : null, { enabled: isOperator });
  const { data: auditLogs } = useApi<AuditLog[]>(
    isOperator ? "/system/audit-logs" : null,
    { enabled: isOperator },
  );
  const {
    data: pilotUsers,
    reload: reloadUsers,
  } = useApi<PilotUser[]>(isOperator ? "/system/users" : null, {
    enabled: isOperator,
  });
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");
  const [created, setCreated] = useState<ProvisionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const updateForm = (key: keyof typeof EMPTY_FORM, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const provision = async (event: React.FormEvent) => {
    event.preventDefault();
    setCreating(true);
    setCreateError("");
    setCopied(false);
    try {
      const result = await api.post<ProvisionResult>("/system/users", {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role: form.role,
        ...(form.role === "farmer"
          ? {
              county: form.county.trim() || undefined,
              crop: form.crop.trim() || undefined,
            }
          : {}),
      });
      setCreated(result);
      setForm({ ...EMPTY_FORM });
      await reloadUsers();
    } catch (caught) {
      setCreateError(errorMessage(caught));
    } finally {
      setCreating(false);
    }
  };

  const copyPassword = async () => {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(created.temporaryPassword);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const exportCsv = async (entity: string) => {
    setExporting(entity);
    setExportError("");
    try {
      const response = await fetch(`${API_BASE}/system/export?entity=${entity}`, {
        credentials: "include",
      });
      if (!response.ok) throw new Error(`Export failed (${response.status})`);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `climateos-${entity}.csv`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch (caught) {
      setExportError(caught instanceof Error ? caught.message : t("state.error"));
    } finally {
      setExporting(null);
    }
  };

  if (loading) {
    return (
      <>
        <PageHeader section={t("console.title")} />
        <main id="main-content" className="mx-auto w-full max-w-5xl px-4 pb-16 pt-24 sm:px-6">
          <p className="text-sm text-white/70">{t("state.loading")}</p>
        </main>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <PageHeader section={t("console.title")} />
        <main id="main-content" className="mx-auto w-full max-w-md px-4 pb-16 pt-24 sm:px-6">
          <div className="glass-card !p-6">
            <h1 className="font-display text-2xl font-bold text-white">{t("console.title")}</h1>
            <p className="mt-2 text-sm text-white/70">{t("console.signInRequired")}</p>
            <a href="/login" className="pill-btn primary mt-5 inline-flex">
              {t("auth.signIn")}
            </a>
            <a href="/" className="mt-3 block text-xs text-white/60 underline">
              {t("console.backHome")}
            </a>
          </div>
        </main>
      </>
    );
  }

  if (!isOperator) {
    return (
      <>
        <PageHeader section={t("console.title")} />
        <main id="main-content" className="mx-auto w-full max-w-md px-4 pb-16 pt-24 sm:px-6">
          <div className="glass-card !p-6">
            <h1 className="font-display text-2xl font-bold text-white">{t("console.title")}</h1>
            <p className="mt-2 text-sm text-white/70">{t("console.notAllowed")}</p>
            <a href="/" className="pill-btn primary mt-5 inline-flex">
              {t("console.backHome")}
            </a>
          </div>
        </main>
      </>
    );
  }

  const cards: Array<{ label: string; value: number | undefined }> = [
    { label: t("console.farmers"), value: summary?.farmers },
    { label: t("console.alerts"), value: summary?.alerts },
    { label: t("console.loans"), value: summary?.loans },
    { label: t("console.listings"), value: summary?.listings },
    { label: "Farms", value: summary?.farms },
    { label: "Policies", value: summary?.policies },
    { label: "Notifications", value: summary?.notifications },
  ];

  return (
    <>
      <PageHeader section={t("console.title")} />
      <main id="main-content" className="mx-auto w-full max-w-5xl px-4 pb-16 pt-24 sm:px-6">
        <Breadcrumbs items={[{ label: t("console.title") }]} />
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <a href="/" className="mb-2 inline-flex min-h-[44px] items-center gap-2 text-xs text-white/70 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t("console.backHome")}
          </a>
          <h1 className="font-display text-3xl font-bold text-white">{t("console.title")}</h1>
          <p className="text-xs text-white/60">
            {user.email} · {user.role} · {user.tenantId}
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="pill-btn" onClick={() => void reload()}>
            {t("action.refresh")}
          </button>
          <button
            type="button"
            className="pill-btn"
            onClick={() => {
              void logout().then(() => {
                window.location.href = "/";
              });
            }}
          >
            {t("action.signOut")}
          </button>
        </div>
      </div>

      <section className="glass-card !p-5" aria-label={t("console.summary")}>
        <h2 className="mb-3 font-display text-xl font-bold text-white">{t("console.summary")}</h2>
        {summaryLoading && !summary && (
          <p className="text-sm text-white/70">{t("state.loading")}</p>
        )}
        {summaryError && !summary && (
          <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="alert">
            {t("state.error")} <span className="text-white/60">({summaryError})</span>
          </p>
        )}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cards.map((card) => (
            <div key={card.label} className="rounded-2xl border border-white/15 bg-white/5 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                {card.label}
              </p>
              <p className="mt-1 text-2xl font-bold text-white">
                {card.value ?? "—"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-card mt-5 !p-5" aria-label={t("console.exportCsv")}>
        <h2 className="mb-3 font-display text-xl font-bold text-white">{t("console.exportCsv")}</h2>
        <p className="mb-3 text-xs text-white/60">{t("console.securityBody")}</p>
        {exportError && (
          <p className="mb-3 rounded-lg border border-red-400/40 bg-red-400/10 p-2 text-sm text-red-100" role="alert">
            {exportError}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {(["farmers", "alerts", "loans", "listings"] as const).map((entity) => (
            <button
              key={entity}
              type="button"
              className="pill-btn"
              disabled={exporting !== null}
              onClick={() => void exportCsv(entity)}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {exporting === entity ? t("state.loading") : `${entity} CSV`}
            </button>
          ))}
        </div>
      </section>

      <section className="glass-card mt-5 !p-5" aria-label={t("console.audit")}>
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-white">
          <ShieldCheck className="h-5 w-5 text-[#FFD58A]" aria-hidden="true" />
          {t("console.audit")}
        </h2>
        {!auditLogs || auditLogs.length === 0 ? (
          <p className="text-sm text-white/60">{t("state.empty")}</p>
        ) : (
          <>
            <div className="space-y-2 sm:hidden">
              {auditLogs.slice(0, 50).map((entry) => (
                <div key={entry.id} className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs">
                  <p className="font-semibold text-white">{entry.action}</p>
                  <p className="mt-0.5 text-white/65">
                    {entry.entity}
                    {entry.entityId ? ` #${entry.entityId.slice(0, 8)}` : ""}
                  </p>
                  <p className="mt-0.5 text-[10px] text-white/45">
                    {new Date(entry.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-white/60">
                    <th className="px-2 py-2 font-semibold">Action</th>
                    <th className="px-2 py-2 font-semibold">Entity</th>
                    <th className="px-2 py-2 font-semibold">When</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.slice(0, 50).map((entry) => (
                    <tr key={entry.id} className="border-b border-white/10 text-white/85">
                      <td className="px-2 py-2">{entry.action}</td>
                      <td className="px-2 py-2">
                        {entry.entity}
                        {entry.entityId ? ` #${entry.entityId.slice(0, 8)}` : ""}
                      </td>
                      <td className="px-2 py-2">
                        {new Date(entry.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <section className="glass-card mt-5 !p-5" aria-label="Pilot accounts">
        <h2 className="mb-2 flex items-center gap-2 font-display text-xl font-bold text-white">
          <UserPlus className="h-5 w-5 text-[#FFD58A]" aria-hidden="true" />
          Pilot accounts
        </h2>
        <p className="mb-4 text-xs leading-relaxed text-white/60">
          Create an account for a pilot user when SMS verification is not yet
          available. The temporary password is shown once and must be changed at
          first sign-in; until then, the account can only read its session and
          set a new password.
        </p>

        {created && (
          <div className="mb-4 rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-3" role="status">
            <p className="text-sm font-semibold text-emerald-100">
              Account created for {created.user.fullName} ({created.user.email})
            </p>
            <p className="mt-1 text-xs text-emerald-100/80">
              Share this temporary password privately. It is not shown again.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <code className="min-h-[44px] flex-1 rounded-lg border border-white/20 bg-black/30 px-3 py-2 font-mono text-sm text-white">
                {created.temporaryPassword}
              </code>
              <Button type="button" variant="secondary" onClick={() => void copyPassword()}>
                <Copy className="h-4 w-4" aria-hidden="true" />
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
          </div>
        )}

        {createError && (
          <p className="mb-3 rounded-lg border border-red-400/40 bg-red-400/10 p-2 text-sm text-red-100" role="alert">
            {createError}
          </p>
        )}

        <form className="grid gap-3 sm:grid-cols-2" onSubmit={provision}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pilot-name">Full name</Label>
            <Input
              id="pilot-name"
              value={form.fullName}
              onChange={(event) => updateForm("fullName", event.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pilot-email">Email</Label>
            <Input
              id="pilot-email"
              type="email"
              value={form.email}
              onChange={(event) => updateForm("email", event.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pilot-phone">Phone</Label>
            <Input
              id="pilot-phone"
              type="tel"
              placeholder="0712 345 678"
              value={form.phone}
              onChange={(event) => updateForm("phone", event.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pilot-role">Role</Label>
            <select
              id="pilot-role"
              value={form.role}
              onChange={(event) => updateForm("role", event.target.value)}
              className="min-h-[44px] w-full rounded-2xl border border-white/25 bg-white/10 px-3.5 py-2 text-sm text-white focus-visible:border-white/60"
            >
              {PROVISION_ROLES.map((role) => (
                <option key={role} value={role} className="bg-[#1B1030]">
                  {role.replace("_", " ")}
                </option>
              ))}
            </select>
          </div>
          {form.role === "farmer" && (
            <>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="pilot-county">County</Label>
                <Input
                  id="pilot-county"
                  placeholder="Nakuru"
                  value={form.county}
                  onChange={(event) => updateForm("county", event.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="pilot-crop">Primary crop</Label>
                <Input
                  id="pilot-crop"
                  placeholder="Maize"
                  value={form.crop}
                  onChange={(event) => updateForm("crop", event.target.value)}
                />
              </div>
            </>
          )}
          <div className="sm:col-span-2">
            <Button type="submit" disabled={creating}>
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              {creating ? "Creating…" : "Create pilot account"}
            </Button>
          </div>
        </form>

        <h3 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
          Accounts in this workspace
        </h3>
        {!pilotUsers || pilotUsers.length === 0 ? (
          <p className="text-sm text-white/60">{t("state.empty")}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-white/60">
                  <th className="px-2 py-2 font-semibold">Name</th>
                  <th className="px-2 py-2 font-semibold">Role</th>
                  <th className="px-2 py-2 font-semibold">Status</th>
                  <th className="px-2 py-2 font-semibold">Last sign-in</th>
                </tr>
              </thead>
              <tbody>
                {pilotUsers.slice(0, 50).map((entry) => (
                  <tr key={entry.id} className="border-b border-white/10 text-white/85">
                    <td className="px-2 py-2">
                      <span className="block font-semibold text-white">{entry.fullName}</span>
                      <span className="text-xs text-white/55">{entry.email}</span>
                    </td>
                    <td className="px-2 py-2">{entry.role}</td>
                    <td className="px-2 py-2">
                      {entry.mustChangePassword ? (
                        <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-xs text-amber-100">
                          Password change pending
                        </span>
                      ) : (
                        <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-xs text-emerald-100">
                          {entry.status}
                        </span>
                      )}
                    </td>
                    <td className="px-2 py-2 text-xs text-white/60">
                      {entry.lastLoginAt
                        ? new Date(entry.lastLoginAt).toLocaleString()
                        : "Never"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      </main>
    </>
  );
}
