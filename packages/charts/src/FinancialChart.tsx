import { LineSeries } from "./LineSeries";

const disbursed = [12, 18, 16, 22, 28, 24, 30, 26, 34, 31, 29, 36];
const repaid = [8, 9, 11, 14, 13, 16, 18, 17, 20, 22, 21, 24];

export function FinancialChart() {
  return <LineSeries series={[disbursed, repaid]} colors={["#7fd3c1", "#e07a72"]} />;
}
