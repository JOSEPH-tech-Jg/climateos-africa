import { africaOutline, tone, type MapPoint } from "./geography";

export function SchematicMap({ points, caption }: { points: MapPoint[]; caption: string }) {
  return (
    <div>
      <svg className="cos-map" viewBox="0 0 420 340" role="img" aria-label={caption}>
        <text x="16" y="24" fill="#8ea6b8" fontSize="11">{caption}</text>
        <path d={africaOutline} fill="#143246" stroke="#7fd3c1" strokeOpacity="0.45" />
        {points.map((point) => (
          <g key={point.id}>
            <circle cx={point.x} cy={point.y} r={8 + point.value / 18} fill={tone(point.value)} fillOpacity="0.22" />
            <circle cx={point.x} cy={point.y} r="4.5" fill={tone(point.value)} />
            <text x={point.x + 8} y={point.y - 8} fill="#e7f0f6" fontSize="11">{point.name}</text>
          </g>
        ))}
      </svg>
      <div className="cos-legend">
        {points.map((point) => (
          <span key={point.id}><i className="cos-dot" style={{ background: tone(point.value) }} />{point.name}: {point.note}</span>
        ))}
      </div>
    </div>
  );
}

export async function mountMapbox(container: HTMLElement, token: string): Promise<void> {
  if (!token) {
    throw new Error("Mapbox token is not configured");
  }
  const mapbox = await import("mapbox-gl");
  mapbox.default.accessToken = token;
  const map = new mapbox.default.Map({
    container,
    style: "mapbox://styles/mapbox/satellite-streets-v12",
    center: [37.9, 0.4],
    zoom: 4.2,
  });
  map.addControl(new mapbox.default.NavigationControl());
}
