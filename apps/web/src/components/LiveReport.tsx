"use client";

import { useApi } from "@/lib/use-api";

function isPrimitive(value: unknown): value is string | number | boolean {
  return ["string", "number", "boolean"].includes(typeof value);
}

function label(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]/g, " ")
    .replace(/^./, (char) => char.toUpperCase());
}

function Value({ value, depth = 0 }: { value: unknown; depth?: number }) {
  if (value === null || value === undefined || value === "") {
    return <span className="text-white/40">—</span>;
  }
  if (isPrimitive(value)) {
    return <span className="text-white/85">{String(value)}</span>;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return <span className="text-white/40">None recorded</span>;
    return (
      <ul className="mt-1 space-y-1">
        {value.slice(0, 20).map((entry, index) => (
          <li key={index} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            {isPrimitive(entry) ? (
              String(entry)
            ) : (
              <Value value={entry} depth={depth + 1} />
            )}
          </li>
        ))}
      </ul>
    );
  }
  if (depth >= 2) {
    return <span className="text-white/55">{JSON.stringify(value)}</span>;
  }
  const record = value as Record<string, unknown>;
  return (
    <dl className="mt-1 grid gap-2 sm:grid-cols-2">
      {Object.entries(record).map(([key, entry]) => (
        <div key={key} className="rounded-lg border border-white/10 bg-white/[0.02] p-2">
          <dt className="text-[10px] font-bold uppercase tracking-wider text-white/45">
            {label(key)}
          </dt>
          <dd className="mt-1 text-xs leading-relaxed text-white/80">
            <Value value={entry} depth={depth + 1} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function LiveReport({
  title,
  subtitle,
  endpoint,
  hide = [],
}: {
  title: string;
  subtitle?: string;
  endpoint: string;
  hide?: string[];
}) {
  const { data, loading, error, reload } = useApi<Record<string, unknown>>(endpoint);
  const entries = data
    ? Object.entries(data).filter(([key]) => !hide.includes(key))
    : [];

  return (
    <section
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
      aria-label={title}
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-white">{title}</h2>
          {subtitle && <p className="text-xs text-white/55">{subtitle}</p>}
        </div>
        <button type="button" className="pill-btn" onClick={() => void reload()}>
          Refresh
        </button>
      </div>
      {loading && <p className="text-sm text-white/60">Loading…</p>}
      {error && (
        <p
          className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100"
          role="alert"
        >
          {error}
        </p>
      )}
      {!loading && !error && entries.length === 0 && (
        <p className="text-sm text-white/55">No report data returned.</p>
      )}
      {entries.length > 0 && (
        <dl className="grid gap-3 md:grid-cols-2">
          {entries.map(([key, value]) => (
            <div key={key} className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-white/45">
                {label(key)}
              </dt>
              <dd className="mt-2 text-xs leading-relaxed text-white/80">
                <Value value={value} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
