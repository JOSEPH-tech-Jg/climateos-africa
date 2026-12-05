import { BarSeries } from "./BarSeries";

const yields = [1.4, 3.6, 1.1, 2.8, 1.9, 2.2];

export function YieldChart({ values = yields }: { values?: number[] }) {
  return <BarSeries values={values} suffix="t" />;
}
