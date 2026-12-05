import type { ReactNode } from "react";

export function Card({
  title,
  eyebrow,
  action,
  children,
  className = "",
}: {
  title?: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`cos-card ${className}`.trim()}>
      {(title || action || eyebrow) && (
        <header className="cos-row" style={{ justifyContent: "space-between", marginBottom: 12 }}>
          <div>
            {eyebrow && <div className="cos-kicker">{eyebrow}</div>}
            {title && <h2>{title}</h2>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
