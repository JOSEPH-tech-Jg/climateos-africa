import { LineSeries } from "./LineSeries";

const expected = [20, 24, 18, 12, 10, 16, 30, 34, 26, 18, 12, 9];
const lower = expected.map((value) => Math.round(value * 0.7));
const upper = expected.map((value) => Math.round(value * 1.25));

export function ForecastChart() {
  return <LineSeries series={[lower, expected, upper]} colors={["#648092", "#7fd3c1", "#e2b15a"]} />;
}
