"use client";

import { useMemo, useState } from "react";
import { api, errorMessage } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { useAuth } from "@/lib/auth";
import { enqueueRequest } from "@/lib/offline-queue";
import { RecordCards } from "@/components/RecordCards";
import { canWriteEndpoint } from "@/lib/roles";

export type LiveColumn = {
  key: string;
  label: string;
  format?: "number" | "date" | "currency";
};

export type LiveField = {
  name: string;
  label: string;
  type?: "text" | "number" | "select";
  options?: string[];
  required?: boolean;
  placeholder?: string;
};

export function LiveTable({
  title,
  subtitle,
  endpoint,
  columns,
  fields = [],
  readOnly = false,
  limit = 50,
}: {
  title: string;
  subtitle?: string;
  endpoint: string;
  columns: LiveColumn[];
  fields?: LiveField[];
  readOnly?: boolean;
  limit?: number;
}) {
  const { user } = useAuth();
  const { data, loading, error, reload } = useApi<unknown>(endpoint);
  const canWrite = Boolean(user && canWriteEndpoint(user.role, endpoint));
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const rows = useMemo<Record<string, unknown>[]>(() => {
    if (Array.isArray(data)) return data as Record<string, unknown>[];
    if (data && typeof data === "object") {
      const record = data as Record<string, unknown>;
      for (const key of [
        "data",
        "items",
        "models",
        "results",
        "rows",
        "prices",
        "buyers",
        "contracts",
        "counties",
        "farmers",
        "credits",
        "measurements",
        "projects",
        "alerts",
      ]) {
        if (Array.isArray(record[key])) return record[key] as Record<string, unknown>[];
      }
    }
    return [];
  }, [data]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setFormError(null);
    setMessage(null);
    let payload: Record<string, unknown> | null = null;
    try {
      payload = {};
      for (const field of fields) {
        const raw = form[field.name]?.trim();
        if (!raw) {
          if (field.required) throw new Error(`${field.label} is required`);
          continue;
        }
        payload[field.name] = field.type === "number" ? Number(raw) : raw;
      }
      await api.post(endpoint, payload);
      setForm({});
      setShowForm(false);
      setMessage("Saved.");
      await reload();
    } catch (caught) {
      if (payload && typeof navigator !== "undefined" && !navigator.onLine) {
        enqueueRequest({ path: endpoint, method: "POST", body: payload });
        setForm({});
        setShowForm(false);
        setMessage("Saved offline. It will sync when you reconnect.");
      } else {
        setFormError(errorMessage(caught));
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5" aria-label={title}>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-white">{title}</h2>
          {subtitle && <p className="text-xs text-white/55">{subtitle}</p>}
        </div>
        <div className="flex gap-2">
          <button type="button" className="pill-btn" onClick={() => void reload()}>
            Refresh
          </button>
          {!readOnly && fields.length > 0 && (!user || canWrite) && (
            <button
              type="button"
              className="pill-btn primary"
              onClick={() => (user ? setShowForm((value) => !value) : undefined)}
              disabled={!user}
              title={user ? undefined : "Sign in to add a record"}
            >
              New record
            </button>
          )}
        </div>
      </div>

      {!readOnly && fields.length > 0 && user && !canWrite && (
        <p className="mb-2 rounded-lg border border-white/15 bg-white/[0.04] p-2 text-xs text-white/65">
          Your role has read-only access to this module.
        </p>
      )}

      {message && (
        <p className="mb-2 rounded-lg border border-emerald-400/40 bg-emerald-400/10 p-2 text-sm text-emerald-100" role="status">
          {message}
        </p>
      )}

      {showForm && user && canWrite && (
        <form onSubmit={submit} className="mb-4 grid gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 sm:grid-cols-2">
          {fields.map((field) => (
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
              {saving ? "Saving…" : "Save"}
            </button>
            <button type="button" className="pill-btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading && <p className="text-sm text-white/60">Loading…</p>}
      {error && (
        <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && rows.length === 0 && <p className="text-sm text-white/55">No records yet.</p>}

      {rows.length > 0 && (
        <>
          <RecordCards rows={rows} columns={columns} limit={limit} />
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-white/55">
                  {columns.map((column) => (
                    <th key={column.key} className="px-2 py-2 font-semibold">
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, limit).map((row, index) => (
                  <tr key={String(row.id ?? index)} className="border-b border-white/10 text-white/85">
                    {columns.map((column) => (
                      <td key={column.key} className="max-w-[280px] truncate px-2 py-2">
                        {format(row[column.key], column.format)}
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

function format(value: unknown, kind?: LiveColumn["format"]) {
  if (value === null || value === undefined || value === "") return "—";
  if (kind === "date") {
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString();
  }
  if (kind === "number") return Number(value).toLocaleString();
  if (kind === "currency") return Number(value).toLocaleString(undefined, { maximumFractionDigits: 0 });
  return String(value);
}
