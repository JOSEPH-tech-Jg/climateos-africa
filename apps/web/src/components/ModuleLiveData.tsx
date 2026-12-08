"use client";

import { useMemo, useState } from "react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useApi } from "@/lib/use-api";
import { api, errorMessage } from "@/lib/api";
import { enqueueRequest } from "@/lib/offline-queue";
import { RecordCards } from "@/components/RecordCards";
import { canWriteModule } from "@/lib/roles";

type Column = {
  key: string;
  label: string;
  format?: "number" | "date" | "currency";
};

type Field = {
  name: string;
  label: string;
  type?: "text" | "number" | "select";
  options?: string[];
  required?: boolean;
  placeholder?: string;
};

type ModuleConfig = {
  endpoint: string;
  columns: Column[];
  fields: Field[];
  readOnly?: boolean;
};

const CONFIG: Record<string, ModuleConfig> = {
  climatepulse: {
    endpoint: "/climatepulse/alerts",
    columns: [
      { key: "severity", label: "Severity" },
      { key: "message", label: "Message" },
      { key: "county", label: "County" },
      { key: "issuedAt", label: "Issued", format: "date" },
    ],
    fields: [
      { name: "county", label: "County", required: true, placeholder: "Nakuru" },
      {
        name: "severity",
        label: "Severity",
        type: "select",
        options: ["info", "watch", "warning", "emergency"],
        required: true,
      },
      { name: "message", label: "Message", required: true, placeholder: "What should farmers do?" },
    ],
  },
  climateshield: {
    endpoint: "/climateshield/farms",
    columns: [
      { key: "name", label: "Farm" },
      { key: "county", label: "County" },
      { key: "areaHa", label: "Area (ha)", format: "number" },
      { key: "createdAt", label: "Added", format: "date" },
    ],
    fields: [
      { name: "name", label: "Farm name", required: true },
      { name: "county", label: "County", required: true },
      { name: "areaHa", label: "Area (ha)", type: "number", required: true },
    ],
  },
  climatefinance: {
    endpoint: "/climatefinance/loans",
    columns: [
      { key: "principal", label: "Principal", format: "currency" },
      { key: "currency", label: "Currency" },
      { key: "status", label: "Status" },
      { key: "purpose", label: "Purpose" },
    ],
    fields: [
      { name: "principal", label: "Principal", type: "number", required: true },
      { name: "purpose", label: "Purpose", required: true },
      { name: "termMonths", label: "Term (months)", type: "number" },
    ],
  },
  climatecarbon: {
    endpoint: "/climatecarbon/projects",
    columns: [
      { key: "name", label: "Project" },
      { key: "county", label: "County" },
      { key: "status", label: "Status" },
      { key: "areaHa", label: "Area (ha)", format: "number" },
    ],
    fields: [
      { name: "name", label: "Project name", required: true },
      { name: "county", label: "County", required: true },
      { name: "areaHa", label: "Area (ha)", type: "number" },
    ],
  },
  climatemarket: {
    endpoint: "/climatemarket/listings",
    columns: [
      { key: "commodity", label: "Commodity" },
      { key: "quantityKg", label: "Quantity (kg)", format: "number" },
      { key: "pricePerKg", label: "Price / kg", format: "currency" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "commodity", label: "Commodity", required: true },
      { name: "quantityKg", label: "Quantity (kg)", type: "number", required: true },
      { name: "pricePerKg", label: "Price / kg", type: "number", required: true },
    ],
  },
  climatelivestock: {
    endpoint: "/climatelivestock/animals",
    columns: [
      { key: "tag", label: "Tag" },
      { key: "species", label: "Species" },
      { key: "breed", label: "Breed" },
      { key: "healthStatus", label: "Health" },
    ],
    fields: [
      { name: "tag", label: "Tag / name", required: true },
      { name: "species", label: "Species", required: true },
      { name: "breed", label: "Breed" },
    ],
  },
  climateinsurance: {
    endpoint: "/climateinsurance/crop-policies",
    columns: [
      { key: "crop", label: "Crop" },
      { key: "sumInsured", label: "Cover", format: "currency" },
      { key: "premium", label: "Premium", format: "currency" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "crop", label: "Crop", required: true },
      { name: "sumInsured", label: "Cover", type: "number", required: true },
      { name: "premium", label: "Premium", type: "number" },
    ],
  },
  climatelogistics: {
    endpoint: "/climatelogistics/truck-bookings",
    columns: [
      { key: "pickup", label: "Pickup" },
      { key: "dropoff", label: "Drop-off" },
      { key: "tonnes", label: "Tonnes", format: "number" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "pickup", label: "Pickup", required: true },
      { name: "dropoff", label: "Drop-off", required: true },
      { name: "tonnes", label: "Tonnes", type: "number", required: true },
    ],
  },
  climatewater: {
    endpoint: "/climatewater/risk-analyses",
    columns: [
      { key: "county", label: "County" },
      { key: "score", label: "Risk score", format: "number" },
      { key: "severity", label: "Severity" },
      { key: "summary", label: "Summary" },
    ],
    fields: [
      { name: "county", label: "County", required: true },
      { name: "score", label: "Risk score", type: "number", required: true },
      { name: "summary", label: "Summary", required: true },
    ],
  },
  climategov: {
    endpoint: "/climategov/county/climate-score",
    columns: [
      { key: "county", label: "County" },
      { key: "score", label: "Climate score", format: "number" },
      { key: "createdAt", label: "Updated", format: "date" },
    ],
    fields: [
      { name: "county", label: "County", required: true },
      { name: "score", label: "Score", type: "number", required: true },
    ],
  },
  climatecommunity: {
    endpoint: "/climatecommunity/cooperatives",
    columns: [
      { key: "name", label: "Cooperative" },
      { key: "county", label: "County" },
      { key: "members", label: "Members", format: "number" },
    ],
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "county", label: "County", required: true },
      { name: "members", label: "Members", type: "number" },
    ],
  },
  climateai: {
    endpoint: "/climateai/models",
    columns: [
      { key: "name", label: "Model" },
      { key: "version", label: "Version" },
      { key: "status", label: "Status" },
    ],
    fields: [],
    readOnly: true,
  },
};

function formatValue(value: unknown, format?: Column["format"]): string {
  if (value === null || value === undefined || value === "") return "—";
  if (format === "date") {
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString();
  }
  if (format === "number") return Number(value).toLocaleString();
  if (format === "currency") return Number(value).toLocaleString(undefined, { maximumFractionDigits: 0 });
  return String(value);
}

export function ModuleLiveData({ moduleKey }: { moduleKey: string }) {
  const config = CONFIG[moduleKey];
  const { user } = useAuth();
  const { t } = useI18n();
  const { data, loading, error, reload } = useApi<unknown[]>(
    config?.endpoint ?? null,
  );
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [queued, setQueued] = useState(false);
  const canWrite = Boolean(user && config && canWriteModule(user.role, moduleKey));

  const rows = useMemo<Record<string, unknown>[]>(() => {
    if (Array.isArray(data)) return data as Record<string, unknown>[];
    if (data && typeof data === "object") {
      const record = data as Record<string, unknown>;
      for (const key of [
        "data",
        "models",
        "items",
        "results",
        "rows",
        "prices",
        "buyers",
        "contracts",
      ]) {
        if (Array.isArray(record[key])) {
          return record[key] as Record<string, unknown>[];
        }
      }
    }
    return [];
  }, [data]);

  if (!config) return null;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;
    setSaving(true);
    setFormError(null);
    setQueued(false);
    let payload: Record<string, unknown> | null = null;
    try {
      payload = {};
      for (const field of config.fields) {
        const raw = form[field.name]?.trim();
        if (!raw) {
          if (field.required) throw new Error(`${field.label} is required`);
          continue;
        }
        payload[field.name] = field.type === "number" ? Number(raw) : raw;
      }
      await api.post(config.endpoint, payload);
      setForm({});
      setShowForm(false);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 3000);
      await reload();
    } catch (caught) {
      if (payload && typeof navigator !== "undefined" && !navigator.onLine) {
        enqueueRequest({ path: config.endpoint, method: "POST", body: payload });
        setForm({});
        setShowForm(false);
        setQueued(true);
        window.setTimeout(() => setQueued(false), 5000);
      } else {
        setFormError(errorMessage(caught));
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="module-live" className="mt-6" aria-label={t("live.title")}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">{t("live.title")}</h2>
          <p className="text-xs text-white/60">{t("live.subtitle")}</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="pill-btn" onClick={() => void reload()}>
            {t("action.refresh")}
          </button>
          {!config.readOnly && (!user || canWrite) && (
            <button
              type="button"
              className="pill-btn primary"
              onClick={() => (user ? setShowForm((value) => !value) : undefined)}
              disabled={!user}
              title={user ? undefined : t("state.signInToAdd")}
            >
              {t("action.newRecord")}
            </button>
          )}
        </div>
      </div>

      {!config.readOnly && user && !canWrite && (
        <p className="mb-2 rounded-lg border border-white/15 bg-white/[0.04] p-2 text-xs text-white/65">
          {t("state.readOnlyRole")}
        </p>
      )}

      {saved && (
        <p className="mb-2 rounded-lg border border-emerald-400/40 bg-emerald-400/10 p-2 text-sm text-emerald-100" role="status">
          Saved.
        </p>
      )}
      {queued && (
        <p className="mb-2 rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="status">
          {t("state.queued")}
        </p>
      )}

      {showForm && user && canWrite && (
        <form onSubmit={submit} className="mb-4 grid gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 sm:grid-cols-2">
          {config.fields.map((field) => (
            <label key={field.name} className="flex flex-col gap-1 text-xs font-semibold text-white/80">
              {field.label}
              {field.type === "select" ? (
                <select
                  className="min-h-[44px] rounded-xl border border-white/20 bg-[#0E081C] px-3 text-sm text-white"
                  value={form[field.name] ?? ""}
                  required={field.required}
                  onChange={(event) => setForm((value) => ({ ...value, [field.name]: event.target.value }))}
                >
                  <option value="">Select…</option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="min-h-[44px] rounded-xl border border-white/20 bg-[#0E081C] px-3 text-sm text-white placeholder:text-white/40"
                  type={field.type === "number" ? "number" : "text"}
                  inputMode={field.type === "number" ? "decimal" : undefined}
                  value={form[field.name] ?? ""}
                  required={field.required}
                  placeholder={field.placeholder}
                  onChange={(event) => setForm((value) => ({ ...value, [field.name]: event.target.value }))}
                />
              )}
            </label>
          ))}
          {formError && (
            <p className="sm:col-span-2 rounded-lg border border-[#FF7A6B]/50 bg-[#FF7A6B]/15 p-2 text-sm text-[#FFD9D4]" role="alert">
              {formError}
            </p>
          )}
          <div className="flex gap-2 sm:col-span-2">
            <button type="submit" className="pill-btn primary" disabled={saving}>
              {saving ? t("action.saving") : t("action.save")}
            </button>
            <button type="button" className="pill-btn" onClick={() => setShowForm(false)}>
              {t("action.cancel")}
            </button>
          </div>
        </form>
      )}

      {loading && <p className="text-sm text-white/70">{t("state.loading")}</p>}
      {error && (
        <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="alert">
          {t("state.error")} <span className="text-white/60">({error})</span>
        </p>
      )}
      {!loading && !error && rows.length === 0 && (
        <p className="text-sm text-white/60">{t("state.empty")}</p>
      )}

      {rows.length > 0 && (
        <>
          <RecordCards rows={rows} columns={config.columns} limit={50} />
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-white/60">
                  {config.columns.map((column) => (
                    <th key={column.key} className="px-2 py-2 font-semibold">
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 50).map((row, index) => (
                  <tr key={String(row.id ?? index)} className="border-b border-white/10 text-white/85">
                    {config.columns.map((column) => (
                      <td key={column.key} className="max-w-[260px] truncate px-2 py-2">
                        {formatValue(row[column.key], column.format)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
