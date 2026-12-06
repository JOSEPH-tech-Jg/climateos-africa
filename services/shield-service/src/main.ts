import { serve } from "@climateos/server-kit";
import { FarmerService } from "./farmer.service";
import { FarmService } from "./farm.service";
import { CropService } from "./crop.service";
import { AlertService } from "./alert.service";
import { YieldService } from "./yield.service";

const farmers = new FarmerService();
const farms = new FarmService();
const crops = new CropService();
const alerts = new AlertService();
const yields = new YieldService();

serve("shield-service", Number(process.env.PORT ?? 8002), {
  "GET /farmers": () => farmers.list(),
  "POST /farmers": ({ body }) => farmers.register(body as never),
  "GET /farms": () => farms.list(),
  "GET /crops": () => crops.cycles(),
  "GET /alerts": () => alerts.list(),
  "GET /yield": () => yields.predict(),
});
