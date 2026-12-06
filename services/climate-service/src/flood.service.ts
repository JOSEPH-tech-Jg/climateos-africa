import { climateRisks } from "@climateos/utilities";

export class FloodService {
  assess() {
    return climateRisks.filter((risk) => risk.hazard === "flood");
  }
}
