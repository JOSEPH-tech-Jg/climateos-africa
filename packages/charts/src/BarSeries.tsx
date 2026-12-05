export function BarSeries({ values, suffix = "" }: { values: number[]; suffix?: string }) {
  const peak = Math.max(...values, 1);
  const width = 560;
  const height = 220;
  const gap = 8;
  const barWidth = (width - 24) / values.length - gap;
  return (
    <svg className="cos-chart" viewBox={`0 0 ${width} ${height}`} role="img">
      {values.map((value, index) => {
        const barHeight = (value / peak) * 160;
        const x = 12 + index * (barWidth + gap);
        const y = 180 - barHeight;
        return (
          <g key={index}>
            <rect x={x} y={y} width={barWidth} height={barHeight} rx="4" fill="#1f8f86" />
            <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" fill="#8ea6b8" fontSize="10">
              {value}{suffix}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
