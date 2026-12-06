import { climateRisks, severityLabel } from "@climateos/utilities";

export class RiskService {
  score(input: { rainfallMm: number; soilMoisture: number; temperatureC: number }) {
    const deficit = Math.max(0, (80 - input.rainfallMm) / 80);
    const dryness = Math.max(0, (45 - input.soilMoisture) / 45);
    const heat = Math.max(0, (input.temperatureC - 28) / 12);
    const score = Math.round(Math.min(100, 100 * (0.5 * deficit + 0.35 * dryness + 0.15 * heat)));
    return { score, severity: severityLabel(score), registry: climateRisks };
  }
}
