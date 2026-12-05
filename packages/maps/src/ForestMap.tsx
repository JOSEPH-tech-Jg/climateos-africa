import { forestPoints } from "./geography";
import { SchematicMap } from "./SchematicMap";

export function ForestMap() {
  return <SchematicMap points={forestPoints} caption="Forest and agroforestry projects" />;
}
