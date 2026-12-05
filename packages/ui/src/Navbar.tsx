import type { ReactNode } from "react";

export function Navbar({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <header className="cos-navbar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="cos-row">{actions}</div>
    </header>
  );
}
