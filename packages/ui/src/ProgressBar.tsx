export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const width = Math.max(0, Math.min(100, value));
  return (
    <div>
      {(label || value !== undefined) && (
        <div className="cos-row" style={{ justifyContent: "space-between", marginBottom: 6, fontSize: 13 }}>
          <span className="cos-muted">{label}</span>
          <span>{Math.round(width)}%</span>
        </div>
      )}
      <div className="cos-bar" aria-valuenow={width} aria-valuemin={0} aria-valuemax={100} role="progressbar">
        <span style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
