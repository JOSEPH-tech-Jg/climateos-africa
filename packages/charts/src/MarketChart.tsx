import { marketPrices } from "@climateos/utilities";
import { LineSeries } from "./LineSeries";

export function MarketChart() {
  return <LineSeries series={[marketPrices.maize, marketPrices.sorghum, marketPrices.coffee]} colors={["#8eb6d9", "#e2b15a", "#8fce9a"]} />;
}
