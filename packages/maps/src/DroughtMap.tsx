import { droughtPoints } from "./geography";
import { SchematicMap } from "./SchematicMap";

export function DroughtMap() {
  return <SchematicMap points={droughtPoints} caption="Drought exposure" />;
}
