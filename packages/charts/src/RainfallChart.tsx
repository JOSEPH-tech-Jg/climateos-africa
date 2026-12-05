import { rainfallOutlook } from "@climateos/utilities";
import { BarSeries } from "./BarSeries";

export function RainfallChart({ values = rainfallOutlook }: { values?: number[] }) {
  return <BarSeries values={values} suffix="mm" />;
}
