import { carbonCredits, trees } from "@climateos/utilities";
export class CarbonService {
  inventory() {
    const tonnes = trees.reduce((sum, tree) => sum + tree.carbonTco2e, 0);
    return { standingTonnes: Number(tonnes.toFixed(3)), credits: carbonCredits };
  }
}
