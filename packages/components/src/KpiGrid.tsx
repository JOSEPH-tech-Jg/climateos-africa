export function KpiGrid({ items }: { items: { label: string; value: string; note?: string }[] }) {
  return (
    <div className="cos-grid cos-grid-4">
      {items.map((item) => (
        <article key={item.label} className="cos-card cos-kpi">
          <div className="cos-kicker">{item.label}</div>
          <strong>{item.value}</strong>
          {item.note && <em>{item.note}</em>}
        </article>
      ))}
    </div>
  );
}
