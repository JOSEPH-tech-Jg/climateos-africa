import { floodPoints } from "./geography";
import { SchematicMap } from "./SchematicMap";

export function FloodMap() {
  return <SchematicMap points={floodPoints} caption="Flood exposure" />;
}
