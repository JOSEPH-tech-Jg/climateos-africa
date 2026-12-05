import { heatPoints } from "./geography";
import { SchematicMap } from "./SchematicMap";

export function HeatMap() {
  return <SchematicMap points={heatPoints} caption="Temperature field" />;
}
