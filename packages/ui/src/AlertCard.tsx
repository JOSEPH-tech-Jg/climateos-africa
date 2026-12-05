import type { Severity } from "@climateos/utilities";

export function AlertCard({
  severity,
  title,
  body,
  meta,
}: {
  severity: Severity;
  title: string;
  body: string;
  meta?: string;
}) {
  return (
    <article className={`cos-alert cos-${severity}`}>
      <span className={`cos-pill cos-${severity}`}>{severity}</span>
      <div>
        <strong>{title}</strong>
        <p className="cos-muted" style={{ margin: "4px 0 0", fontSize: 13 }}>{body}</p>
        {meta && <div className="cos-kicker" style={{ marginTop: 6 }}>{meta}</div>}
      </div>
    </article>
  );
}
