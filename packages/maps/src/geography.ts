export interface MapPoint {
  id: string;
  name: string;
  x: number;
  y: number;
  value: number;
  note: string;
}

export const africaOutline =
  "M168 38 C190 30 214 36 232 52 C250 40 276 48 286 70 C304 78 318 104 312 128 C330 146 328 176 310 196 C318 220 300 248 276 258 C270 286 246 304 220 300 C198 318 168 310 154 288 C132 292 108 274 104 250 C82 236 74 206 86 182 C70 160 74 128 96 112 C104 86 132 62 156 58 C158 46 162 42 168 38 Z";

export const droughtPoints: MapPoint[] = [
  { id: "garissa", name: "Garissa", x: 292, y: 168, value: 86, note: "Pasture deficit" },
  { id: "turkana", name: "Turkana", x: 250, y: 132, value: 81, note: "Food security stress" },
  { id: "dodoma", name: "Dodoma", x: 268, y: 210, value: 71, note: "Late planting risk" },
  { id: "shewa", name: "East Shewa", x: 300, y: 118, value: 63, note: "Belg rainfall deficit" },
];

export const floodPoints: MapPoint[] = [
  { id: "tana", name: "Tana River", x: 286, y: 186, value: 78, note: "River stage high" },
  { id: "kisumu", name: "Kisumu", x: 236, y: 176, value: 54, note: "Nyando watch" },
  { id: "masaka", name: "Masaka", x: 214, y: 168, value: 28, note: "Basin stable" },
];

export const forestPoints: MapPoint[] = [
  { id: "tana-forest", name: "Tana riparian", x: 286, y: 190, value: 64, note: "Verification" },
  { id: "masaka-shade", name: "Masaka shade", x: 212, y: 166, value: 82, note: "Credits issued" },
  { id: "nyagatare", name: "Nyagatare", x: 208, y: 188, value: 36, note: "Design stage" },
];

export const waterPoints: MapPoint[] = [
  { id: "tana-water", name: "Tana", x: 286, y: 186, value: 78, note: "Above alert" },
  { id: "victoria", name: "Victoria basin", x: 228, y: 174, value: 48, note: "Seasonal rise" },
  { id: "garissa-borehole", name: "Garissa boreholes", x: 292, y: 164, value: 22, note: "Low recharge" },
];

export const livestockPoints: MapPoint[] = [
  { id: "garissa-herd", name: "Garissa herds", x: 294, y: 160, value: 74, note: "Body condition watch" },
  { id: "nyagatare-cattle", name: "Nyagatare cattle", x: 206, y: 186, value: 32, note: "Stable" },
  { id: "turkana-herd", name: "Turkana pastoral", x: 246, y: 128, value: 84, note: "Migration pressure" },
];

export const heatPoints: MapPoint[] = [
  { id: "garissa-heat", name: "Garissa", x: 292, y: 168, value: 34, note: "34°C" },
  { id: "kisumu-heat", name: "Kisumu", x: 236, y: 176, value: 27, note: "27°C" },
  { id: "shewa-heat", name: "East Shewa", x: 300, y: 118, value: 22, note: "22°C" },
  { id: "dodoma-heat", name: "Dodoma", x: 268, y: 210, value: 29, note: "29°C" },
];

export function tone(value: number): string {
  if (value >= 80) return "#e07a72";
  if (value >= 60) return "#e2b15a";
  if (value >= 40) return "#8eb6d9";
  return "#7fd3c1";
}
