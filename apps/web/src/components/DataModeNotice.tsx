const TONES: Record<string, string> = {
  live: "border-emerald-400/40 bg-emerald-400/10 text-emerald-100",
  available: "border-emerald-400/40 bg-emerald-400/10 text-emerald-100",
  simulated: "border-amber-400/40 bg-amber-400/10 text-amber-100",
  manual: "border-sky-400/40 bg-sky-400/10 text-sky-100",
  partial: "border-sky-400/40 bg-sky-400/10 text-sky-100",
  unavailable: "border-rose-400/40 bg-rose-400/10 text-rose-100",
  not_measured: "border-white/20 bg-white/5 text-white/70",
  future_target: "border-white/20 bg-white/5 text-white/70",
};

export function DataModeBadge({ mode, label }: { mode: string; label?: string }) {
  const tone = TONES[mode] ?? "border-white/20 bg-white/5 text-white/70";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${tone}`}
    >
      {label ?? mode.replace(/_/g, " ")}
    </span>
  );
}

/**
 * A short, visible statement of where the data on a page comes from.
 * Use this anywhere the screen contains demo, manual or partial records.
 */
export function DataModeNotice({
  mode,
  title,
  children,
}: {
  mode: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <aside
      className="mb-5 rounded-2xl border border-white/12 bg-[#100b1b]/70 p-4 backdrop-blur"
      aria-label="Data source and limits"
    >
      <div className="flex flex-wrap items-center gap-2">
        <DataModeBadge mode={mode} />
        <h2 className="text-sm font-semibold text-white">{title}</h2>
      </div>
      <div className="mt-2 text-xs leading-relaxed text-white/65">{children}</div>
    </aside>
  );
}
