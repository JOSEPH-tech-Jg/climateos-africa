import type { Severity } from "@climateos/utilities";

const labels: Record<Severity, string> = {
  info: "Normal",
  watch: "Watch",
  warning: "Warning",
  emergency: "Severe",
};

export function RiskIndicator({ score, severity, label }: { score: number; severity: Severity; label?: string }) {
  return (
    <div className={`cos-risk cos-${severity}`}>
      <div className="cos-risk-meter">{Math.round(score)}</div>
      <div>
        <strong>{label ?? labels[severity]}</strong>
        <div className="cos-muted" style={{ fontSize: 12 }}>Risk index 0–100</div>
      </div>
    </div>
  );
}
