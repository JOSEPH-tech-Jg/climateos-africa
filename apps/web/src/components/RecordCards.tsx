export type CardColumn = {
  key: string;
  label: string;
  format?: "number" | "date" | "currency";
};

function format(value: unknown, kind?: CardColumn["format"]): string {
  if (value === null || value === undefined || value === "") return "—";
  if (kind === "date") {
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString();
  }
  if (kind === "number") return Number(value).toLocaleString();
  if (kind === "currency")
    return Number(value).toLocaleString(undefined, { maximumFractionDigits: 0 });
  return String(value);
}

/**
 * Mobile fallback for data tables. Each record becomes a small card with
 * readable labels, avoiding horizontal scrolling on narrow screens.
 */
export function RecordCards({
  rows,
  columns,
  limit = 50,
}: {
  rows: Record<string, unknown>[];
  columns: CardColumn[];
  limit?: number;
}) {
  if (rows.length === 0) return null;
  return (
    <div className="space-y-2 sm:hidden">
      {rows.slice(0, limit).map((row, index) => (
        <dl
          key={String(row.id ?? index)}
          className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs"
        >
          {columns.map((column) => (
            <div key={column.key} className="min-w-0">
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-white/45">
                {column.label}
              </dt>
              <dd className="mt-0.5 break-words text-white/85">
                {format(row[column.key], column.format)}
              </dd>
            </div>
          ))}
        </dl>
      ))}
    </div>
  );
}

export { format as formatCell };
