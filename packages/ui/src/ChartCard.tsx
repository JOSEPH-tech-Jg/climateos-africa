import type { ReactNode } from "react";

export function ChartCard({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="cos-chart-card">
      <header style={{ marginBottom: 8 }}>
        <h2>{title}</h2>
        {note && <p className="cos-muted" style={{ margin: "4px 0 0", fontSize: 12 }}>{note}</p>}
      </header>
      {children}
    </section>
  );
}
