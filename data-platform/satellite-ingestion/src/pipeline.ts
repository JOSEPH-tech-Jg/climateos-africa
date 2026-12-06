export interface Scene { id: string; county: string; capturedOn: string; ndvi: number; cloudCover: number; }

export function acceptScene(scene: Scene): Scene | null {
  if (scene.cloudCover > 0.4) return null;
  return scene;
}

export const scenes: Scene[] = [
  { id: "s2_garissa", county: "Garissa", capturedOn: "2026-11-28", ndvi: 0.21, cloudCover: 0.05 },
  { id: "s2_kisumu", county: "Kisumu", capturedOn: "2026-11-28", ndvi: 0.62, cloudCover: 0.12 },
  { id: "s2_masaka", county: "Masaka", capturedOn: "2026-11-27", ndvi: 0.71, cloudCover: 0.08 },
];
