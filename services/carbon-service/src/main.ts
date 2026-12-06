import { serve } from "@climateos/server-kit";
import { CarbonService } from "./carbon.service";
import { TreeService } from "./tree.service";
import { ForestService } from "./forest.service";
import { MarketplaceService } from "./marketplace.service";

const carbon = new CarbonService();
const trees = new TreeService();
const forests = new ForestService();
const market = new MarketplaceService();

serve("carbon-service", Number(process.env.PORT ?? 8004), {
  "GET /carbon": () => carbon.inventory(),
  "GET /trees": () => trees.registry(),
  "GET /forests": () => forests.projects(),
  "GET /marketplace": () => market.listings(),
});
