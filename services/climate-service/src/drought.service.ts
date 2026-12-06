import { climateRisks } from "@climateos/utilities";

export class DroughtService {
  assess() {
    return climateRisks.filter((risk) => risk.hazard === "drought");
  }
}
