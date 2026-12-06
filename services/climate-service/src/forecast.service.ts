import { rainfallOutlook, weather } from "@climateos/utilities";

export class ForecastService {
  outlook() {
    return {
      issuedAt: "2026-12-02T06:00:00Z",
      horizonDays: 30,
      dekadalRainfallMm: rainfallOutlook,
      counties: weather.map((observation) => ({
        county: observation.county,
        country: observation.country,
        baselineTempC: observation.tempC,
        seasonalRainfallMm: rainfallOutlook.reduce((sum, value) => sum + value, 0),
      })),
    };
  }
}
