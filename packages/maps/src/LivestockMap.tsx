import { livestockPoints } from "./geography";
import { SchematicMap } from "./SchematicMap";

export function LivestockMap() {
  return <SchematicMap points={livestockPoints} caption="Livestock condition" />;
}
