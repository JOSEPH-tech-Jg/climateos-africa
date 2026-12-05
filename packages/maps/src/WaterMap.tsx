import { waterPoints } from "./geography";
import { SchematicMap } from "./SchematicMap";

export function WaterMap() {
  return <SchematicMap points={waterPoints} caption="Water systems" />;
}
