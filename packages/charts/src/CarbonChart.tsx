import { LineSeries } from "./LineSeries";

const stock = [1.2, 1.6, 2.1, 2.4, 3.0, 3.4, 4.2, 4.8, 5.1, 5.6, 6.0, 6.4];

export function CarbonChart({ values = stock }: { values?: number[] }) {
  return <LineSeries series={[values]} colors={["#8fce9a"]} />;
}
