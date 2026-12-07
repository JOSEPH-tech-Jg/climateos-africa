import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { WeatherService } from "../../integrations/weather/weather.service";

export type HazardLevel = "low" | "moderate" | "high" | "severe";

export interface HazardAssessment {
  hazard: "drought" | "flood" | "heat" | "crop_stress";
  level: HazardLevel;
  score: number;
  drivers: string[];
  basis: string;
  uncertainty: string;
  suggestedAction: string;
}

@Injectable()
export class ClimatePulseService {
  constructor(
    private prisma: PrismaService,
    private readonly weather: WeatherService,
  ) {}

  async getObservations(tenantId: string) {
    return this.prisma.observations.findMany({
      where: { tenantId },
      orderBy: { observedAt: "desc" },
      take: 100,
    });
  }

  async createObservation(data: any) {
    return this.prisma.observations.create({ data });
  }

  async getPredictions(tenantId: string) {
    return this.prisma.predictions.findMany({
      where: { tenantId },
      orderBy: { generatedAt: "desc" },
      take: 50,
    });
  }

  async createPrediction(data: any) {
    return this.prisma.predictions.create({ data });
  }

  async getAlerts(tenantId: string) {
    return this.prisma.alerts.findMany({
      where: { tenantId },
      orderBy: { issuedAt: "desc" },
      take: 50,
    });
  }

  async createAlert(data: any) {
    return this.prisma.alerts.create({ data });
  }

  /**
   * A time- and location-bounded outlook that answers "what should I prepare
   * for?" while keeping forecast, observation, scenario and alert distinct.
   * This is decision support, not an official hazard warning.
   */
  async getOutlook(tenantId: string, county = "Nairobi", horizonDays = 7) {
    const horizon = Math.min(365, Math.max(1, Math.round(horizonDays)));
    const forecast = await this.weather.getForecast(county, tenantId);
    const [predictions, alerts] = await Promise.all([
      this.prisma.predictions.findMany({
        where: { tenantId },
        orderBy: { generatedAt: "desc" },
        take: 10,
      }),
      this.prisma.alerts.findMany({
        where: { tenantId, county },
        orderBy: { issuedAt: "desc" },
        take: 10,
      }),
    ]);

    const days = forecast.daily.slice(0, Math.min(horizon, forecast.daily.length));
    const rain = days.reduce((sum, day) => sum + day.rainfallMm, 0);
    const maxTemp = days.reduce((max, day) => Math.max(max, day.tempMaxC), 0);
    const soil = forecast.current.soilMoisturePct;
    const sourceIsLive = forecast.source === "open-meteo";

    const hazards: HazardAssessment[] = [];

    const droughtScore = Math.round(
      Math.max(0, Math.min(100, (100 - soil) * 0.55 + Math.max(0, 20 - rain) * 2.25)),
    );
    hazards.push({
      hazard: "drought",
      level: this.level(droughtScore),
      score: droughtScore,
      drivers: [
        `Surface soil moisture ${Math.round(soil)}%`,
        `${Math.round(rain)} mm forecast over ${days.length} day(s)`,
        sourceIsLive ? "Open-Meteo forecast inputs" : "Synthetic fallback inputs",
      ],
      basis: `forecast (${forecast.source})`,
      uncertainty: sourceIsLive
        ? "Weather forecasts beyond 5–7 days have limited skill; soil moisture is model-derived."
        : "Fallback data is illustrative and must not be used for operational decisions.",
      suggestedAction:
        droughtScore >= 60
          ? "Review irrigation and water storage options; avoid fertilizer until soil moisture improves."
          : "Monitor soil moisture and keep mulch in place.",
    });

    const floodScore = Math.round(Math.min(100, Math.max(0, (rain - 60) * 1.1)));
    hazards.push({
      hazard: "flood",
      level: this.level(floodScore),
      score: floodScore,
      drivers: [
        `${Math.round(rain)} mm accumulated rainfall forecast`,
        `${Math.round(Math.max(...days.map((day) => day.precipitationProbability), 0))}% peak daily precipitation probability`,
      ],
      basis: `forecast (${forecast.source})`,
      uncertainty:
        "Rainfall accumulation is a forecast. Local drainage, slope and land cover are not yet included.",
      suggestedAction:
        floodScore >= 40
          ? "Clear drainage channels and move livestock and stores away from low-lying ground."
          : "Keep drainage channels clear ahead of the season.",
    });

    const heatScore = Math.round(Math.min(100, Math.max(0, (maxTemp - 32) * 12)));
    hazards.push({
      hazard: "heat",
      level: this.level(heatScore),
      score: heatScore,
      drivers: [
        `${Math.round(maxTemp)}°C forecast maximum temperature`,
        `${Math.round(forecast.current.humidityPct)}% relative humidity`,
      ],
      basis: `forecast (${forecast.source})`,
      uncertainty: "Air temperature at the forecast grid point; on-farm shade and elevation can differ.",
      suggestedAction:
        heatScore >= 40
          ? "Irrigate early or late, provide livestock shade, and avoid mid-day field work."
          : "Continue normal field operations and monitor livestock water.",
    });

    const cropStressScore = Math.round(
      Math.max(0, Math.min(100, (45 - soil) * 2 + Math.max(0, 10 - rain) * 2)),
    );
    hazards.push({
      hazard: "crop_stress",
      level: this.level(cropStressScore),
      score: cropStressScore,
      drivers: [
        `Soil moisture ${Math.round(soil)}%`,
        `${Math.round(rain)} mm forecast rainfall`,
        "Crop stage is not yet part of this assessment",
      ],
      basis: "rules on forecast inputs",
      uncertainty: "Rule-based screening only; it has not been validated as an agronomic model.",
      suggestedAction:
        cropStressScore >= 50
          ? "Prioritise the most valuable fields for irrigation and delay top-dressing."
          : "Continue scouting and record crop condition.",
    });

    const highest = hazards.reduce((worst, item) =>
      item.score > worst.score ? item : worst,
    );

    return {
      county,
      horizonDays: horizon,
      generatedAt: new Date().toISOString(),
      summary: {
        headline: `${county}: ${highest.hazard.replace("_", " ")} risk is ${highest.level}`,
        highestHazard: highest.hazard,
        highestLevel: highest.level,
        highestScore: highest.score,
      },
      evidence: {
        weatherSource: forecast.source,
        weatherGeneratedAt: forecast.generatedAt,
        forecastDaysUsed: days.length,
        storedPredictionRecords: predictions.length,
        storedAlertRecords: alerts.length,
        liveProvider: sourceIsLive,
        coverage: "Forecast grid point for the selected county; not a farm-level observation.",
      },
      hazards,
      storedPredictions: predictions.map((prediction) => ({
        id: prediction.id,
        model: prediction.model,
        label: prediction.label,
        score: prediction.score,
        confidence: prediction.confidence,
        generatedAt: prediction.generatedAt,
      })),
      recentAlerts: alerts.map((alert) => ({
        id: alert.id,
        severity: alert.severity,
        message: alert.message,
        issuedAt: alert.issuedAt,
        acknowledgedAt: alert.acknowledgedAt,
      })),
      review: {
        humanReviewRequired: highest.score >= 60,
        reason:
          highest.score >= 60
            ? "A high screening score must be reviewed by a qualified person before an alert is issued or action is taken."
            : "Screening only. No warning should be inferred from this outlook.",
      },
      caveats: [
        "This is decision support, not an official weather or disaster warning.",
        "Forecast skill decreases with lead time; local conditions can differ.",
        sourceIsLive
          ? "Weather values come from Open-Meteo."
          : "Weather values come from a synthetic fallback and are illustrative only.",
        "Crop-specific validation and on-farm sensor data are not yet connected.",
      ],
    };
  }

  private level(score: number): HazardLevel {
    if (score >= 75) return "severe";
    if (score >= 50) return "high";
    if (score >= 25) return "moderate";
    return "low";
  }
}
