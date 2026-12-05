import type { ReactNode } from "react";

export function MapCard({ title, legend, children }: { title: string; legend?: ReactNode; children: ReactNode }) {
  return (
    <section className="cos-map-card">
      <header style={{ marginBottom: 12 }}>
        <div className="cos-kicker">Operating picture</div>
        <h2>{title}</h2>
      </header>
      {children}
      {legend && <div className="cos-legend">{legend}</div>}
    </section>
  );
}
