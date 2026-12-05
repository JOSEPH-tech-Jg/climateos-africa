export function LineSeries({ series, colors }: { series: number[][]; colors: string[] }) {
  const width = 560;
  const height = 220;
  const flat = series.flat();
  const peak = Math.max(...flat, 1);
  const min = Math.min(...flat, 0);
  const span = peak - min || 1;

  function path(values: number[]): string {
    return values
      .map((value, index) => {
        const x = 16 + (index * (width - 32)) / Math.max(values.length - 1, 1);
        const y = 24 + ((peak - value) / span) * 160;
        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");
  }

  return (
    <svg className="cos-chart" viewBox={`0 0 ${width} ${height}`} role="img">
      {[0, 1, 2, 3].map((line) => (
        <line key={line} x1="16" x2={width - 16} y1={24 + line * 40} y2={24 + line * 40} stroke="rgba(186,214,232,0.12)" />
      ))}
      {series.map((values, index) => (
        <path key={index} d={path(values)} fill="none" stroke={colors[index] ?? "#7fd3c1"} strokeWidth="2.4" />
      ))}
    </svg>
  );
}
