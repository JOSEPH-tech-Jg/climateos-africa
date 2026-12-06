import { crops } from "@climateos/utilities";
export class YieldService {
  predict() {
    return crops.map((cycle) => ({
      cropId: cycle.id,
      crop: cycle.crop,
      tonnesPerHectare: cycle.yieldForecastTHa,
      confidence: cycle.status === "growing" ? 0.74 : 0.58,
    }));
  }
}
