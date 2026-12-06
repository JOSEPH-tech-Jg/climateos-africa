import { serve } from "@climateos/server-kit";
import { LayerService } from "./layer.service";
import { GeocodeService } from "./geocode.service";
const layers = new LayerService();
const geocode = new GeocodeService();
serve("mapping-service", Number(process.env.PORT ?? 8007), {
  "GET /layers": () => layers.catalog(),
  "GET /geocode": ({ query }) => geocode.find(query.get("q") ?? ""),
});
