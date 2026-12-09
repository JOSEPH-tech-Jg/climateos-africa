import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import {
  HistoricalDay,
  WeatherService,
} from "../../integrations/weather/weather.service";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";

type CropProfile = {
  name: string;
  waterNeedMm: number;
  droughtTolerance: number;
  heatTolerance: number;
  heatLimitC: number;
  benchmarkYieldKgHa: number;
};

/**
 * Agronomic reference values used for a transparent water-balance ranking.
 * These are planning benchmarks, not variety-specific recommendations, and the
 * response always says so.
 */
const CROPS: CropProfile[] = [
  { name: "Sorghum", waterNeedMm: 380, droughtTolerance: 5, heatTolerance: 5, heatLimitC: 40, benchmarkYieldKgHa: 1200 },
  { name: "Millet", waterNeedMm: 320, droughtTolerance: 5, heatTolerance: 5, heatLimitC: 42, benchmarkYieldKgHa: 1000 },
  { name: "Maize", waterNeedMm: 550, droughtTolerance: 2, heatTolerance: 2, heatLimitC: 35, benchmarkYieldKgHa: 2500 },
  { name: "Beans", waterNeedMm: 350, droughtTolerance: 3, heatTolerance: 3, heatLimitC: 34, benchmarkYieldKgHa: 900 },
  { name: "Groundnut", waterNeedMm: 450, droughtTolerance: 3, heatTolerance: 4, heatLimitC: 38, benchmarkYieldKgHa: 1000 },
  { name: "Sunflower", waterNeedMm: 420, droughtTolerance: 4, heatTolerance: 4, heatLimitC: 38, benchmarkYieldKgHa: 1200 },
  { name: "Cassava", waterNeedMm: 650, droughtTolerance: 4, heatTolerance: 4, heatLimitC: 38, benchmarkYieldKgHa: 8000 },
  { name: "Rice", waterNeedMm: 1000, droughtTolerance: 1, heatTolerance: 4, heatLimitC: 38, benchmarkYieldKgHa: 4000 },
  { name: "Wheat", waterNeedMm: 520, droughtTolerance: 2, heatTolerance: 2, heatLimitC: 32, benchmarkYieldKgHa: 2000 },
  { name: "Potato", waterNeedMm: 500, droughtTolerance: 2, heatTolerance: 2, heatLimitC: 30, benchmarkYieldKgHa: 8000 },
];

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function round(value: number, decimals = 0) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}

function mean(values: number[]) {
  return values.length ? sum(values) / values.length : 0;
}

function median(values: number[]) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

function percentile(values: number[], p: number) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = clamp(Math.floor((sorted.length - 1) * p), 0, sorted.length - 1);
  return sorted[index];
}

function linearRegression(points: Array<{ x: number; y: number }>) {
  const n = points.length;
  if (n < 2) return { slope: 0, intercept: points[0]?.y ?? 0, r2: 0 };
  const sumX = sum(points.map((point) => point.x));
  const sumY = sum(points.map((point) => point.y));
  const sumXY = sum(points.map((point) => point.x * point.y));
  const sumXX = sum(points.map((point) => point.x * point.x));
  const denominator = n * sumXX - sumX * sumX;
  if (denominator === 0) {
    return { slope: 0, intercept: mean(points.map((point) => point.y)), r2: 0 };
  }
  const slope = (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;
  const meanY = sumY / n;
  const totalVariance = sum(points.map((point) => (point.y - meanY) ** 2));
  const residualVariance = sum(
    points.map((point) => (point.y - (intercept + slope * point.x)) ** 2),
  );
  return {
    slope,
    intercept,
    r2: totalVariance === 0 ? 0 : 1 - residualVariance / totalVariance,
  };
}

@Injectable()
export class VisionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly weather: WeatherService,
  ) {}

  private cropProfile(name: string) {
    return (
      CROPS.find((crop) => crop.name.toLowerCase() === name.toLowerCase()) ??
      CROPS.find((crop) => crop.name === "Maize")!
    );
  }

  private buildMonthDayStats(days: HistoricalDay[]) {
    const stats = new Map<string, { rainfall: number[]; tempMax: number[] }>();
    for (const day of days) {
      const key = day.date.slice(5, 10);
      const entry = stats.get(key) ?? { rainfall: [], tempMax: [] };
      entry.rainfall.push(day.rainfallMm);
      entry.tempMax.push(day.tempMaxC);
      stats.set(key, entry);
    }
    return stats;
  }

  private expectedRainfallForDates(
    dates: string[],
    stats: Map<string, { rainfall: number[]; tempMax: number[] }>,
  ) {
    return sum(
      dates.map((date) => mean(stats.get(date.slice(5, 10))?.rainfall ?? [])),
    );
  }

  /**
   * A 90-day seasonal outlook built from a real historical archive plus the
   * live 16-day forecast. The statistical skill beyond the forecast horizon is
   * low; the response states that explicitly and is never labelled validated.
   */
  async seasonalOutlook(tenantId: string, county = "Nairobi", horizonDays = 90) {
    const horizon = clamp(Math.round(horizonDays), 1, 180);
    const [forecast, history] = await Promise.all([
      this.weather.getForecast(county, tenantId),
      this.weather.getHistoricalDaily(county, 5),
    ]);

    const nearTermDays = forecast.daily.slice(0, 10);
    const nearTermRainfall = sum(nearTermDays.map((day) => day.rainfallMm));

    if (history.days.length < 365) {
      return {
        status: "insufficient_data" as const,
        county,
        horizonDays: horizon,
        generatedAt: new Date().toISOString(),
        nearTerm: {
          days: nearTermDays.length,
          rainfallMm: round(nearTermRainfall, 1),
          source: forecast.source,
        },
        answer:
          "The historical archive is unavailable, so no seasonal probability can be computed. The short-range forecast is still shown.",
        validated: false,
        caveats: [
          "No 90-day probability is produced without a historical baseline.",
          "Weather forecasts beyond 5-7 days have limited skill.",
        ],
      };
    }

    const stats = this.buildMonthDayStats(history.days);
    const start = new Date();
    start.setUTCHours(0, 0, 0, 0);
    start.setUTCDate(start.getUTCDate() + 1);
    const windowDates = Array.from({ length: horizon }, (_, index) =>
      new Date(start.getTime() + index * 86_400_000).toISOString().slice(0, 10),
    );

    const expectedRainfallMm = this.expectedRainfallForDates(windowDates, stats);
    const nearTermExpectedMm = this.expectedRainfallForDates(
      nearTermDays.map((day) => day.date),
      stats,
    );

    const historyByDate = new Map(history.days.map((day) => [day.date, day]));
    const years = [...new Set(history.days.map((day) => day.date.slice(0, 4)))];
    const windowTotals: number[] = [];
    for (const year of years) {
      const values: number[] = [];
      let present = 0;
      for (const date of windowDates) {
        const day = historyByDate.get(`${year}-${date.slice(5)}`);
        if (day) {
          values.push(day.rainfallMm);
          present += 1;
        }
      }
      if (present >= windowDates.length * 0.7) {
        windowTotals.push(sum(values));
      }
    }

    const medianHistoricalMm = median(windowTotals);
    const droughtProbabilityPct = windowTotals.length
      ? round(
          (windowTotals.filter((value) => value < medianHistoricalMm * 0.75)
            .length /
            windowTotals.length) *
            100,
        )
      : null;
    const belowNormalProbabilityPct = windowTotals.length
      ? round(
          (windowTotals.filter((value) => value < medianHistoricalMm).length /
            windowTotals.length) *
            100,
        )
      : null;
    const nearTermAnomalyPct =
      nearTermExpectedMm > 0
        ? round(((nearTermRainfall - nearTermExpectedMm) / nearTermExpectedMm) * 100)
        : null;

    const confidence =
      windowTotals.length >= 4 && years.length >= 5 ? "moderate" : "low";
    const droughtSignal =
      droughtProbabilityPct !== null && droughtProbabilityPct >= 50
        ? "elevated"
        : droughtProbabilityPct !== null && droughtProbabilityPct >= 30
          ? "watch"
          : "not_elevated";

    return {
      status: "assessed" as const,
      county,
      horizonDays: horizon,
      generatedAt: new Date().toISOString(),
      answer:
        droughtProbabilityPct === null
          ? `A ${horizon}-day climatology is available, but there are not enough complete historical years to state a probability.`
          : `Across ${windowTotals.length} historical years, ${droughtProbabilityPct}% had rainfall below 75% of the median for this ${horizon}-day window. The signal is ${droughtSignal}.`,
      expectedRainfallMm: round(expectedRainfallMm, 1),
      medianHistoricalMm: round(medianHistoricalMm, 1),
      p10HistoricalMm: round(percentile(windowTotals, 0.1), 1),
      p90HistoricalMm: round(percentile(windowTotals, 0.9), 1),
      droughtProbabilityPct,
      belowNormalProbabilityPct,
      droughtSignal,
      nearTerm: {
        days: nearTermDays.length,
        rainfallMm: round(nearTermRainfall, 1),
        expectedClimatologyMm: round(nearTermExpectedMm, 1),
        anomalyPct: nearTermAnomalyPct,
        source: forecast.source,
      },
      model: {
        name: "climateos-seasonal-climatology",
        version: "1.0.0",
        method:
          "Open-Meteo 16-day forecast plus an empirical distribution of the same calendar window in the Open-Meteo historical archive.",
        sampleYears: windowTotals.length,
        confidence,
        validated: false,
        skill:
          "Low beyond the 16-day forecast horizon. This is a planning distribution, not a deterministic forecast.",
      },
      evidence: {
        weatherSource: forecast.source,
        archiveSource: history.source,
        archiveDays: history.days.length,
        generatedAt: forecast.generatedAt,
      },
      validated: false,
      caveats: [
        "Empirical probabilities from 5 years of reanalysis are not an official seasonal forecast.",
        "A historical frequency is not a guarantee for this season.",
        "No crop-stage, soil-type or irrigation data is included in this outlook.",
      ],
    };
  }

  /**
   * Ranks crops with a transparent water-balance and heat-stress calculation.
   * It can return "plant sorghum instead of maize" when the numbers support it,
   * but the recommendation remains a decision aid, not an agronomist sign-off.
   */
  async cropRecommendation(
    tenantId: string,
    input: { county?: string; crop?: string; season?: string; language?: "en" | "sw" },
  ) {
    const county = input.county ?? "Nairobi";
    const currentCrop = input.crop ?? "Maize";
    const language = input.language === "sw" ? "sw" : "en";
    const [outlook, forecast, countyScore] = await Promise.all([
      this.seasonalOutlook(tenantId, county, 90),
      this.weather.getForecast(county, tenantId),
      this.prisma.countyClimateScore.findFirst({
        where: { tenantId, county },
        orderBy: { updatedAt: "desc" },
      }),
    ]);

    if (outlook.status !== "assessed") {
      return {
        status: "insufficient_data" as const,
        county,
        currentCrop,
        season: input.season ?? "next season",
        generatedAt: new Date().toISOString(),
        answer:
          "A seasonal water balance cannot be computed without a historical rainfall baseline, so no crop ranking is produced.",
        validated: false,
        agronomistReviewed: false,
        farmerDecides: true,
      };
    }

    const expectedRainfall = Number(outlook.expectedRainfallMm ?? 0);
    const maxTempC = forecast.daily.length
      ? Math.max(...forecast.daily.map((day) => day.tempMaxC))
      : forecast.current.tempC;
    const climateScore =
      typeof countyScore?.score === "number" ? countyScore.score : 60;

    const ranked = CROPS.map((crop) => {
      const deficitPct =
        crop.waterNeedMm > 0
          ? (crop.waterNeedMm - expectedRainfall) / crop.waterNeedMm
          : 0;
      let waterScore = clamp(100 - deficitPct * 120, 0, 100);
      if (expectedRainfall > crop.waterNeedMm * 1.4) {
        const excessPct =
          ((expectedRainfall - crop.waterNeedMm) / crop.waterNeedMm) * 100;
        waterScore = clamp(waterScore - (excessPct - 40) * 0.5, 0, 100);
      }
      const heatScore =
        maxTempC > crop.heatLimitC
          ? clamp(100 - (maxTempC - crop.heatLimitC) * 12, 0, 100)
          : 100;
      const toleranceBonus = (crop.droughtTolerance - 3) * 3;
      const score = clamp(
        0.55 * waterScore +
          0.25 * heatScore +
          0.2 * climateScore +
          toleranceBonus,
        0,
        100,
      );
      return {
        crop: crop.name,
        score: round(score, 1),
        waterNeedMm: crop.waterNeedMm,
        expectedRainfallMm: round(expectedRainfall, 1),
        waterBalancePct: round(
          ((expectedRainfall - crop.waterNeedMm) / crop.waterNeedMm) * 100,
        ),
        heatStress:
          maxTempC > crop.heatLimitC ? "above_crop_limit" : "within_crop_limit",
        droughtTolerance: crop.droughtTolerance,
        rationale:
          expectedRainfall < crop.waterNeedMm
            ? `${round(crop.waterNeedMm - expectedRainfall)} mm short of the seasonal water need; drought tolerance ${crop.droughtTolerance}/5.`
            : `Rainfall is sufficient for the ${crop.waterNeedMm} mm seasonal need; heat tolerance ${crop.heatTolerance}/5.`,
      };
    }).sort((a, b) => b.score - a.score);

    const leader = ranked[0];
    const current = ranked.find(
      (entry) => entry.crop.toLowerCase() === currentCrop.toLowerCase(),
    );
    const margin = current ? round(leader.score - current.score, 1) : null;
    const switchRecommended =
      leader.crop.toLowerCase() !== currentCrop.toLowerCase() &&
      margin !== null &&
      margin >= 5;

    const headline = switchRecommended
      ? `Plant ${leader.crop} instead of ${currentCrop}`
      : leader.crop.toLowerCase() === currentCrop.toLowerCase()
        ? `Keep ${currentCrop}; it ranks first for this window`
        : `Keep ${currentCrop}; the margin over ${leader.crop} is not large enough to switch`;

    return {
      status: "assessed" as const,
      county,
      season: input.season ?? "next season",
      language,
      generatedAt: new Date().toISOString(),
      headline:
        language === "sw"
          ? switchRecommended
            ? `Panda ${leader.crop} badala ya ${currentCrop}`
            : `Endelea na ${currentCrop}`
          : headline,
      recommendation: switchRecommended ? "switch_crop" : "keep_crop",
      leader,
      comparedWith: current ?? null,
      margin,
      ranking: ranked.slice(0, 5),
      inputs: {
        expectedRainfallMm: round(expectedRainfall, 1),
        forecastMaxTempC: round(maxTempC, 1),
        countyClimateScore: round(climateScore, 1),
        rainfallSource: outlook.evidence,
      },
      assumptions: [
        "Seasonal rainfall is an empirical climatology, not a forecast guarantee.",
        "No soil test, seed catalogue, input price or market contract is included.",
        "Water need and heat limits are crop-level planning benchmarks, not variety-specific.",
      ],
      uncertainty:
        "Water-balance ranking only. It has not been validated against local trial plots or reviewed by an agronomist.",
      farmerDecides: true,
      validated: false,
      agronomistReviewed: false,
      boundary:
        "ClimateOS provides a ranked water-balance comparison. The farmer and a local extension officer make the planting decision.",
    };
  }

  /**
   * Price direction from recorded asking prices. This is a trend estimate, not
   * a transaction price and not a market guarantee.
   */
  async priceForecast(tenantId: string, commodity = "Maize", horizonDays = 30) {
    const listings = await this.prisma.marketListing.findMany({
      where: { tenantId, commodity },
      orderBy: { createdAt: "asc" },
      take: 2000,
    });

    const monthly = new Map<string, number[]>();
    const add = (month: string, price: number) => {
      if (!/^\d{4}-\d{2}$/.test(month) || !Number.isFinite(price) || price <= 0) {
        return;
      }
      const values = monthly.get(month) ?? [];
      values.push(price);
      monthly.set(month, values);
    };

    for (const listing of listings) {
      add(listing.createdAt.toISOString().slice(0, 7), listing.pricePerKg);
      const metadata = (listing.metadata ?? {}) as Record<string, unknown>;
      const history = Array.isArray(metadata.priceHistory)
        ? (metadata.priceHistory as Array<Record<string, unknown>>)
        : [];
      for (const point of history) {
        const price = Number(point.pricePerKg ?? point.price ?? 0);
        const date = String(point.date ?? point.month ?? "");
        if (date.length >= 7) add(date.slice(0, 7), price);
      }
    }

    const points = [...monthly.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, prices], index) => ({
        month,
        x: index,
        y: median(prices),
        samples: prices.length,
      }));

    if (points.length < 3) {
      return {
        status: "insufficient_data" as const,
        commodity,
        generatedAt: new Date().toISOString(),
        observedMonths: points.length,
        answer:
          "At least three months of recorded asking prices are needed for a direction estimate. There are not enough observations in this workspace yet.",
        basis: "asking_prices_from_open_listings",
        transactionPrices: false,
        validated: false,
        caveats: [
          "No trend is produced from a single point in time.",
          "A forecast is not a guaranteed price or buyer.",
        ],
      };
    }

    const regression = linearRegression(points);
    const last = points[points.length - 1];
    const nextEstimate = Math.max(
      0,
      regression.intercept + regression.slope * points.length,
    );
    const changePct = last.y > 0 ? ((nextEstimate - last.y) / last.y) * 100 : 0;
    const direction =
      changePct > 3 ? "increasing" : changePct < -3 ? "decreasing" : "stable";
    const confidence =
      regression.r2 >= 0.6 && points.length >= 6 ? "moderate" : "low";

    return {
      status: "forecast" as const,
      commodity,
      generatedAt: new Date().toISOString(),
      horizonDays: clamp(Math.round(horizonDays), 7, 180),
      answer:
        direction === "increasing"
          ? `${commodity} asking prices are expected to increase by about ${round(changePct, 1)}% next month, based on ${points.length} months of recorded asking prices.`
          : direction === "decreasing"
            ? `${commodity} asking prices are expected to fall by about ${Math.abs(round(changePct, 1))}% next month, based on ${points.length} months of recorded asking prices.`
            : `${commodity} asking prices are expected to stay broadly stable next month.`,
      direction,
      expectedChangePct: round(changePct, 1),
      nextMonthEstimatePerKg: round(nextEstimate, 2),
      confidence,
      model: {
        name: "climateos-asking-price-trend",
        version: "1.0.0",
        method: "Linear trend on monthly median asking prices.",
        r2: round(regression.r2, 2),
        sampleMonths: points.length,
        validated: false,
      },
      monthlySeries: points,
      basis: "asking_prices_from_open_listings",
      transactionPrices: false,
      validated: false,
      caveats: [
        "Uses asking prices, not completed transactions.",
        "Small samples and self-reported quantities can bias the trend.",
        "No guaranteed buyer or offtake is implied.",
      ],
    };
  }

  /**
   * Composite credit indicator that adds historical yield, water, climate and
   * market-risk factors where records exist. It is still explicitly not a
   * lender decision, and missing factors are reported rather than invented.
   */
  async creditAssessment(
    tenantId: string,
    user: AuthUser,
    farmerId?: string,
  ) {
    const privileged = ["admin", "lender", "insurer", "analyst"].includes(
      user.role,
    );
    const farmer = farmerId
      ? await this.prisma.farmer.findFirst({ where: { id: farmerId, tenantId } })
      : privileged
        ? await this.prisma.farmer.findFirst({ where: { tenantId } })
        : await this.prisma.farmer.findFirst({
            where: { tenantId, userId: user.id },
          });

    if (!farmer) {
      return {
        status: "insufficient_data" as const,
        answer:
          "No farmer profile is available for this request, so no credit assessment can be produced.",
        notLenderDecision: true,
        validated: false,
      };
    }
    if (!privileged && farmer.userId !== user.id) {
      throw new NotFoundException("Farmer profile not found");
    }

    const [farms, loans, policies, yieldRecords, countyScore, listings, alerts] =
      await Promise.all([
        this.prisma.farm.findMany({ where: { tenantId, farmerId: farmer.id } }),
        this.prisma.loanApplication.findMany({
          where: { tenantId, farmerId: farmer.id },
          take: 50,
        }),
        this.prisma.insurancePolicy.findMany({
          where: { tenantId, farmerId: farmer.id },
          take: 50,
        }),
        this.prisma.yieldRecord.findMany({
          where: { tenantId, farmerId: farmer.id },
          orderBy: { harvestedAt: "asc" },
          take: 100,
        }),
        this.prisma.countyClimateScore.findFirst({
          where: { tenantId, county: farmer.county },
          orderBy: { updatedAt: "desc" },
        }),
        this.prisma.marketListing.findMany({
          where: { tenantId, commodity: farmer.primaryCrop },
          take: 500,
        }),
        this.prisma.alerts.findMany({
          where: {
            tenantId,
            county: farmer.county,
            issuedAt: { gte: new Date(Date.now() - 365 * 86_400_000) },
          },
          take: 200,
        }),
      ]);

    const farmIds = farms.map((farm) => farm.id);
    const fields = farmIds.length
      ? await this.prisma.field.findMany({
          where: { tenantId, farmId: { in: farmIds } },
          take: 200,
        })
      : [];
    const fieldIds = fields.map((field) => field.id);
    const irrigation = fieldIds.length
      ? await this.prisma.irrigationRecord.findMany({
          where: { tenantId, fieldId: { in: fieldIds } },
          take: 200,
        })
      : [];

    const activeLoans = loans.filter((loan) =>
      ["approved", "active", "disbursed"].includes(loan.status),
    );
    const overdueLoans = loans.filter((loan) => loan.status === "overdue");
    const declinedLoans = loans.filter((loan) => loan.status === "declined");
    const repaymentScore = clamp(
      60 + activeLoans.length * 4 - overdueLoans.length * 30 - declinedLoans.length * 10,
      0,
      100,
    );

    const primaryCrop = this.cropProfile(farmer.primaryCrop);
    const totalYieldKg = sum(yieldRecords.map((record) => record.yieldKg ?? 0));
    const recordedArea = sum(yieldRecords.map((record) => record.areaHa ?? 0));
    const headers = yieldRecords.filter((record) => (record.areaHa ?? 0) > 0);
    const yieldArea = recordedArea > 0 ? recordedArea : sum(headers.map((record) => record.areaHa ?? 0));
    const avgYieldKgHa = yieldArea > 0 ? totalYieldKg / yieldArea : null;
    const yieldRatio =
      avgYieldKgHa !== null
        ? avgYieldKgHa / primaryCrop.benchmarkYieldKgHa
        : null;
    const half = Math.floor(yieldRecords.length / 2);
    const early = mean(yieldRecords.slice(0, half).map((record) => record.yieldKg ?? 0));
    const late = mean(yieldRecords.slice(half).map((record) => record.yieldKg ?? 0));
    const yieldTrendPct =
      half > 0 && early > 0 ? ((late - early) / early) * 100 : null;
    const yieldScore =
      yieldRatio === null
        ? null
        : clamp(
            50 + (yieldRatio - 1) * 50 + clamp(yieldTrendPct ?? 0, -15, 15),
            0,
            100,
          );

    const countyClimateScore =
      typeof countyScore?.score === "number" ? countyScore.score : null;
    const irrigationVolumeM3 = sum(
      irrigation.map((record) => record.volumeM3 ?? 0),
    );
    const waterRisk =
      countyClimateScore === null
        ? null
        : clamp(100 - countyClimateScore - (irrigationVolumeM3 > 0 ? 15 : 0), 0, 100);

    const climateRisk = clamp(alerts.length * 8, 0, 100);
    const prices = listings
      .map((listing) => listing.pricePerKg)
      .filter((price) => Number.isFinite(price) && price > 0);
    const priceMean = mean(prices);
    const priceVariance = prices.length
      ? mean(prices.map((price) => (price - priceMean) ** 2))
      : 0;
    const priceCv = priceMean > 0 ? Math.sqrt(priceVariance) / priceMean : 0;
    const marketRisk = prices.length >= 2 ? clamp(priceCv * 100, 0, 100) : null;

    const factors = [
      {
        factor: "Repayment record",
        score: round(repaymentScore, 1),
        weight: 0.3,
        direction: repaymentScore >= 60 ? "positive" : "negative",
        evidence: `${activeLoans.length} active, ${overdueLoans.length} overdue, ${declinedLoans.length} declined loan records.`,
      },
      {
        factor: "Historical yield",
        score: yieldScore === null ? null : round(yieldScore, 1),
        weight: 0.25,
        direction:
          yieldScore === null ? "insufficient_data" : yieldScore >= 50 ? "positive" : "negative",
        evidence:
          yieldScore === null
            ? "No harvest records with area are stored for this farmer."
            : `${round(avgYieldKgHa ?? 0)} kg/ha against a ${primaryCrop.benchmarkYieldKgHa} kg/ha benchmark; trend ${yieldTrendPct === null ? "not available" : `${round(yieldTrendPct, 1)}%`}.`,
      },
      {
        factor: "Water risk",
        score: waterRisk === null ? null : round(100 - waterRisk, 1),
        weight: 0.15,
        direction:
          waterRisk === null ? "insufficient_data" : waterRisk <= 40 ? "positive" : "negative",
        evidence:
          waterRisk === null
            ? "No county climate score is recorded."
            : `County climate score ${countyClimateScore}; ${irrigationVolumeM3 > 0 ? `${round(irrigationVolumeM3)} m3 of irrigation recorded.` : "no irrigation records."}`,
      },
      {
        factor: "Climate risk",
        score: round(100 - climateRisk, 1),
        weight: 0.15,
        direction: climateRisk <= 30 ? "positive" : "negative",
        evidence: `${alerts.length} county alerts in the last year.`,
      },
      {
        factor: "Market risk",
        score: marketRisk === null ? null : round(100 - marketRisk, 1),
        weight: 0.15,
        direction:
          marketRisk === null ? "insufficient_data" : marketRisk <= 40 ? "positive" : "negative",
        evidence:
          marketRisk === null
            ? "Fewer than two recorded prices for the primary crop."
            : `Price coefficient of variation ${round(priceCv * 100, 1)}%.`,
      },
    ];

    const available = factors.filter(
      (factor): factor is typeof factor & { score: number } =>
        factor.score !== null,
    );
    const totalWeight = sum(available.map((factor) => factor.weight));
    const composite = totalWeight
      ? sum(available.map((factor) => factor.score * factor.weight)) / totalWeight
      : 0;
    const score = clamp(Math.round(300 + composite * 5.5), 300, 850);
    const band =
      score >= 750
        ? "strong"
        : score >= 650
          ? "fair"
          : score >= 550
            ? "developing"
            : "limited";

    return {
      status: "indicative" as const,
      farmerId: farmer.id,
      farmerName: privileged ? farmer.name : null,
      county: farmer.county,
      primaryCrop: farmer.primaryCrop,
      score,
      band,
      composite: round(composite, 1),
      generatedAt: new Date().toISOString(),
      model: {
        name: "climateos-composite-credit-indicator",
        version: "2.0.0",
        method:
          "Weighted summary of repayment records, stored harvest yields, county water/climate context and asking-price stability.",
        weights: {
          repayment: 0.3,
          historicalYield: 0.25,
          waterRisk: 0.15,
          climateRisk: 0.15,
          marketRisk: 0.15,
        },
        factorsAvailable: available.length,
        factorsExpected: factors.length,
        validated: false,
      },
      factors,
      historicalYield: {
        records: yieldRecords.length,
        totalYieldKg: round(totalYieldKg, 1),
        recordedAreaHa: round(yieldArea, 2),
        averageYieldKgHa:
          avgYieldKgHa === null ? null : round(avgYieldKgHa, 1),
        benchmarkYieldKgHa: primaryCrop.benchmarkYieldKgHa,
        trendPct: yieldTrendPct === null ? null : round(yieldTrendPct, 1),
        measured: yieldRecords.length > 0,
      },
      explanation:
        "This indicator summarises records held in ClimateOS. Missing factors are excluded and reported; they are not filled with an invented value.",
      notLenderDecision: true,
      purpose: "indicative_decision_support_only",
      humanReviewRequired: true,
      validated: false,
      caveats: [
        "Not a lender decision, credit approval, or guarantee of repayment.",
        "Fairness and adverse-impact testing have not been completed.",
        "Historical yield is only present when harvest records exist for this farmer.",
      ],
    };
  }

  /**
   * Weather-trigger assessment for a claim. It checks a parametric trigger
   * against the historical archive and returns a recommendation for a human
   * reviewer. It never moves money and never claims satellite verification.
   */
  async claimAssessment(tenantId: string, claimId: string) {
    const claim = await this.prisma.insuranceClaim.findFirst({
      where: { id: claimId, tenantId },
    });
    if (!claim) throw new NotFoundException("Claim not found");

    const policy = claim.policyId
      ? await this.prisma.insurancePolicy.findFirst({
          where: { id: claim.policyId, tenantId },
        })
      : null;
    const farmer = claim.farmerId
      ? await this.prisma.farmer.findFirst({
          where: { id: claim.farmerId, tenantId },
        })
      : policy?.farmerId
        ? await this.prisma.farmer.findFirst({
            where: { id: policy.farmerId, tenantId },
          })
        : null;
    const county = farmer?.county ?? "Nairobi";
    const metadata = {
      ...((policy?.metadata as Record<string, unknown> | null) ?? {}),
      ...((claim.metadata as Record<string, unknown> | null) ?? {}),
    };
    const trigger = String(metadata.trigger ?? "rainfall_deficit");
    const windowDays = clamp(Number(metadata.windowDays ?? 30), 7, 120);
    const thresholdPct = clamp(Number(metadata.thresholdPct ?? 60), 5, 200);
    const history = await this.weather.getHistoricalDaily(county, 5);

    if (history.days.length < windowDays + 365) {
      return {
        status: "insufficient_data" as const,
        claimId,
        county,
        trigger,
        answer:
          "The historical archive is unavailable, so the weather trigger cannot be evaluated.",
        recommendation: "manual_review",
        settlement: "simulated",
        satelliteVerification: "unavailable",
        humanReviewRequired: true,
        validated: false,
      };
    }

    const observedDays = history.days.slice(-windowDays);
    const stats = this.buildMonthDayStats(history.days);
    const expectedRainfallMm = this.expectedRainfallForDates(
      observedDays.map((day) => day.date),
      stats,
    );
    const observedRainfallMm = sum(observedDays.map((day) => day.rainfallMm));
    const observedMaxTempC = observedDays.length
      ? Math.max(...observedDays.map((day) => day.tempMaxC))
      : null;
    const expectedMaxTempC = mean(
      observedDays.map((day) => mean(stats.get(day.date.slice(5, 10))?.tempMax ?? [])),
    );

    if (trigger === "heat_stress") {
      const thresholdC = Number(metadata.thresholdC ?? 38);
      const triggerMet =
        observedMaxTempC !== null && observedMaxTempC >= thresholdC;
      return {
        status: "assessed" as const,
        claimId,
        policyId: claim.policyId,
        county,
        trigger,
        windowDays,
        observedMaxTempC: round(observedMaxTempC ?? 0, 1),
        thresholdC,
        expectedMaxTempC: round(expectedMaxTempC, 1),
        triggerMet,
        recommendation: triggerMet
          ? "approve_for_human_review"
          : "decline_for_human_review",
        answer: triggerMet
          ? `The observed maximum of ${round(observedMaxTempC ?? 0, 1)}C met the ${thresholdC}C heat trigger. A human reviewer must confirm the loss before any decision.`
          : `The observed maximum of ${round(observedMaxTempC ?? 0, 1)}C did not meet the ${thresholdC}C heat trigger.`,
        evidence: {
          source: history.source,
          archiveDays: history.days.length,
          observedDays: observedDays.length,
          method: "observed maximum temperature in the claim window",
        },
        settlement: "simulated",
        satelliteVerification: "unavailable",
        humanReviewRequired: true,
        validated: false,
        caveats: [
          "Weather-station or grid data is not a farm-level loss measurement.",
          "No satellite imagery, assessor report or indemnity calculation is connected.",
          "No money moves; any payout is a recorded, simulated settlement.",
        ],
      };
    }

    const excess = trigger === "excess_rainfall";
    const ratioPct =
      expectedRainfallMm > 0
        ? round((observedRainfallMm / expectedRainfallMm) * 100, 1)
        : null;
    const minimumRainfallMm = Number(metadata.minRainfallMm ?? 10);
    const triggerMet = excess
      ? ratioPct !== null
        ? ratioPct >= thresholdPct
        : observedRainfallMm >= minimumRainfallMm
      : ratioPct !== null
        ? ratioPct <= thresholdPct
        : observedRainfallMm < minimumRainfallMm;

    return {
      status: "assessed" as const,
      claimId,
      policyId: claim.policyId,
      county,
      trigger,
      windowDays,
      observedRainfallMm: round(observedRainfallMm, 1),
      expectedRainfallMm: round(expectedRainfallMm, 1),
      ratioPct,
      thresholdPct,
      triggerMet,
      recommendation: triggerMet
        ? "approve_for_human_review"
        : "decline_for_human_review",
      answer: triggerMet
        ? `The ${windowDays}-day rainfall was ${ratioPct === null ? "below the absolute minimum" : `${ratioPct}% of climatology`}, meeting the ${thresholdPct}% ${excess ? "excess" : "deficit"} trigger. A human reviewer must confirm the loss before any decision.`
        : `The ${windowDays}-day rainfall was ${ratioPct === null ? "above the absolute minimum" : `${ratioPct}% of climatology`}, which does not meet the ${thresholdPct}% ${excess ? "excess" : "deficit"} trigger.`,
      evidence: {
        source: history.source,
        archiveDays: history.days.length,
        observedDays: observedDays.length,
        observedMaxTempC:
          observedMaxTempC === null ? null : round(observedMaxTempC, 1),
        method:
          "Observed window rainfall against the same calendar window in the historical archive.",
      },
      settlement: "simulated",
      satelliteVerification: "unavailable",
      humanReviewRequired: true,
      validated: false,
      caveats: [
        "Grid or station rainfall is not a farm-level loss measurement.",
        "No satellite imagery, assessor report or indemnity calculation is connected.",
        "No money moves; any payout is a recorded, simulated settlement.",
      ],
    };
  }

  /**
   * Investor-facing impact totals computed only from records in the workspace.
   * Each metric states whether it is measured or missing.
   */
  async impactMetrics(tenantId: string) {
    const [
      farmers,
      farms,
      fields,
      yieldAggregate,
      waterAggregate,
      irrigationAggregate,
      trees,
      carbonAggregate,
      credits,
      alerts,
      orders,
    ] = await Promise.all([
      this.prisma.farmer.count({ where: { tenantId } }),
      this.prisma.farm.findMany({ where: { tenantId }, take: 5000 }),
      this.prisma.field.findMany({ where: { tenantId }, take: 5000 }),
      this.prisma.yieldRecord.aggregate({
        where: { tenantId },
        _sum: { yieldKg: true },
        _count: { _all: true },
      }),
      this.prisma.waterAllocation.aggregate({
        where: { tenantId },
        _sum: { volumeM3: true },
      }),
      this.prisma.irrigationRecord.aggregate({
        where: { tenantId },
        _sum: { volumeM3: true },
      }),
      this.prisma.treeRecord.findMany({ where: { tenantId }, take: 5000 }),
      this.prisma.carbonMeasurement.aggregate({
        where: { tenantId },
        _sum: { value: true },
      }),
      this.prisma.carbonCredit.findMany({ where: { tenantId }, take: 5000 }),
      this.prisma.alerts.count({ where: { tenantId } }),
      this.prisma.marketOrder.findMany({ where: { tenantId }, take: 5000 }),
    ]);

    const farmIds = new Set(farms.map((farm) => farm.id));
    const farmsWithFields = new Set(
      fields.map((field) => field.farmId).filter((id): id is string => Boolean(id)),
    );
    const farmsImpacted = [...farmIds].filter((id) => farmsWithFields.has(id)).length;
    const foodProducedKg = Number(yieldAggregate._sum.yieldKg ?? 0);
    const waterManagedM3 =
      Number(waterAggregate._sum.volumeM3 ?? 0) +
      Number(irrigationAggregate._sum.volumeM3 ?? 0);
    const carbonStoredTco2e =
      Number(carbonAggregate._sum.value ?? 0) +
      sum(trees.map((tree) => tree.carbonTco2e ?? 0));
    const creditsIssuedTco2e = sum(
      credits
        .filter((credit) =>
          ["registered", "issued", "retired"].includes(credit.status),
        )
        .map((credit) => credit.tonnes ?? 0),
    );
    const tradeValue = sum(
      orders.map((order) => (order.quantityKg ?? 0) * (order.pricePerKg ?? 0)),
    );

    return {
      generatedAt: new Date().toISOString(),
      metrics: {
        farmersRegistered: {
          value: farmers,
          unit: "farmers",
          measured: farmers > 0,
          source: "farmer records",
        },
        farmsImpacted: {
          value: farmsImpacted,
          unit: "farms",
          measured: farmsImpacted > 0,
          source: "farms with at least one field",
          note: "Impact is inferred from records; it has not been evaluated by an independent study.",
        },
        foodProducedKg: {
          value: round(foodProducedKg, 1),
          unit: "kg",
          measured: Number(yieldAggregate._count?._all ?? 0) > 0,
          source: "harvest yield records",
        },
        waterManagedM3: {
          value: round(waterManagedM3, 1),
          unit: "m3",
          measured: waterManagedM3 > 0,
          source: "water allocations and irrigation records",
        },
        treesPlanted: {
          value: trees.length,
          unit: "trees",
          measured: trees.length > 0,
          source: "tree records",
        },
        carbonStoredTco2e: {
          value: round(carbonStoredTco2e, 2),
          unit: "tCO2e",
          measured: carbonStoredTco2e > 0,
          source: "measurements plus tree carbon estimates",
        },
        creditsIssuedTco2e: {
          value: round(creditsIssuedTco2e, 2),
          unit: "tCO2e",
          measured: creditsIssuedTco2e > 0,
          source: "registered, issued or retired credit records",
        },
        recordedTradeValue: {
          value: round(tradeValue, 2),
          unit: "mixed currency",
          measured: orders.length > 0,
          source: "market order records",
        },
        alertsIssued: {
          value: alerts,
          unit: "alerts",
          measured: alerts > 0,
          source: "alert records",
        },
      },
      caveats: [
        "Metrics are computed from records in this tenant only.",
        "Food produced requires harvest yield records; it is not estimated from area.",
        "No independent impact evaluation, carbon audit or income study has been completed.",
        "Mixed-currency trade value is not a financial statement.",
      ],
    };
  }

  /**
   * County food-security forecast that combines stored assessments with a
   * seasonal rainfall signal. Without stored assessments it still refuses to
   * invent a ranking.
   */
  async foodSecurityForecast(tenantId: string, horizonDays = 180) {
    const horizon = clamp(Math.round(horizonDays), 30, 365);
    const [foodScores, climateScores, alerts] = await Promise.all([
      this.prisma.countyFoodSecurityScore.findMany({
        where: { tenantId },
        orderBy: { updatedAt: "desc" },
        take: 100,
      }),
      this.prisma.countyClimateScore.findMany({
        where: { tenantId },
        orderBy: { updatedAt: "desc" },
        take: 100,
      }),
      this.prisma.alerts.findMany({
        where: { tenantId },
        orderBy: { issuedAt: "desc" },
        take: 200,
      }),
    ]);

    if (!foodScores.length) {
      return {
        status: "insufficient_data" as const,
        horizonDays: horizon,
        generatedAt: new Date().toISOString(),
        answer:
          "No county food-security assessments are recorded, so ClimateOS cannot rank counties. Enter an assessment or connect an approved data source.",
        counties: [],
        weatherUsed: false,
        validated: false,
        caveats: [
          "A weather signal alone is not a food-security classification.",
          "Absence of records is not evidence that food security is stable.",
        ],
      };
    }

    const climateByCounty = new Map(
      climateScores
        .filter((row) => row.county)
        .map((row) => [row.county as string, row.score ?? 0]),
    );
    const alertCounts = new Map<string, number>();
    for (const alert of alerts) {
      if (!alert.county) continue;
      alertCounts.set(alert.county, (alertCounts.get(alert.county) ?? 0) + 1);
    }

    const selected = foodScores.filter((row) => row.county).slice(0, 8);
    const outlooks = await Promise.allSettled(
      selected.map((row) =>
        this.seasonalOutlook(tenantId, row.county as string, horizon),
      ),
    );
    const outlookByCounty = new Map<string, Awaited<ReturnType<VisionService["seasonalOutlook"]>>>();
    selected.forEach((row, index) => {
      const result = outlooks[index];
      if (result.status === "fulfilled") {
        outlookByCounty.set(row.county as string, result.value);
      }
    });

    const counties = selected
      .map((row) => {
        const county = row.county as string;
        const foodScore = clamp(row.score ?? 0, 0, 100);
        const outlook = outlookByCounty.get(county);
        const weatherRisk =
          outlook && outlook.status === "assessed"
            ? (outlook.droughtProbabilityPct ?? null)
            : null;
        const adjusted =
          weatherRisk === null ? foodScore : 0.6 * foodScore + 0.4 * weatherRisk;
        return {
          county,
          storedFoodSecurityScore: round(foodScore),
          climateScore: climateByCounty.get(county) ?? null,
          recentAlertCount: alertCounts.get(county) ?? 0,
          seasonalDroughtProbabilityPct: weatherRisk,
          weatherAdjustedRisk: round(adjusted),
          riskBand:
            adjusted >= 70 ? "high" : adjusted >= 40 ? "moderate" : "low",
          weatherUsed: weatherRisk !== null,
          drivers:
            (row.metadata as Record<string, unknown> | null)?.drivers ?? null,
        };
      })
      .sort((a, b) => b.weatherAdjustedRisk - a.weatherAdjustedRisk);

    const highRisk = counties.filter((row) => row.riskBand === "high");
    return {
      status: "assessed" as const,
      horizonDays: horizon,
      generatedAt: new Date().toISOString(),
      answer: highRisk.length
        ? `${highRisk.length} of ${counties.length} assessed counties are in the high-risk band for the next ${horizon} days: ${highRisk
            .slice(0, 5)
            .map((row) => row.county)
            .join(", ")}.`
        : `No assessed county is currently in the high-risk band. ${counties.length} counties have an assessment.`,
      counties,
      method:
        "Stored county food-security assessment (60%) blended with the empirical seasonal drought probability (40%).",
      weatherUsed: counties.some((row) => row.weatherUsed),
      validated: false,
      humanReviewRequired: true,
      caveats: [
        "County assessments are tenant-entered and may be stale.",
        "The seasonal probability is empirical and not an official forecast.",
        "Do not publish this ranking as an official shortage classification without authority review.",
      ],
    };
  }

  satelliteStatus() {
    return {
      mode: "unavailable" as const,
      provider: "none",
      note:
        "No satellite or Earth-observation adapter is implemented. A Sentinel Hub/Copernicus Statistical API adapter requires partner credentials and a validation review before it can be enabled.",
      configured: Boolean(
        process.env.SENTINELHUB_CLIENT_ID &&
          process.env.SENTINELHUB_CLIENT_SECRET,
      ),
      validated: false,
    };
  }

  /**
   * Machine-readable honesty register for the vision document. It separates
   * what this build computes from what still requires an external partner.
   */
  alignment() {
    const items = [
      {
        vision: "Detect risk across the whole chain",
        status: "implemented",
        evidence: "Live weather, alerts, drought/flood/heat/crop-stress screening",
        limitation: "Rule-based screening, not an independently validated hazard model.",
      },
      {
        vision: "Identify drought 90 days earlier",
        status: "implemented_unvalidated",
        evidence: "GET /api/vision/seasonal-outlook",
        limitation:
          "Empirical climatology plus a 16-day forecast; skill beyond 16 days is low and no accuracy study exists.",
      },
      {
        vision: "Government predicts food shortages",
        status: "implemented_with_records",
        evidence: "GET /api/vision/food-security-forecast",
        limitation:
          "Requires tenant county assessments; no official government feed or validated forecasting model.",
      },
      {
        vision: "NGOs target aid where hunger is rising",
        status: "partial",
        evidence: "County planning records and outlooks",
        limitation: "No allocation optimisation, humanitarian logistics or impact study.",
      },
      {
        vision: "Plant sorghum instead of maize",
        status: "implemented_unvalidated",
        evidence: "GET /api/vision/crop-recommendation",
        limitation:
          "Transparent water-balance ranking, not an agronomist-reviewed variety recommendation.",
      },
      {
        vision: "Drought risk rising",
        status: "implemented",
        evidence: "GET /api/climatepulse/outlook and alerts",
        limitation: "Forecast and rule-based trigger, not an official warning.",
      },
      {
        vision: "Prices expected to increase next month",
        status: "implemented_unvalidated",
        evidence: "GET /api/vision/price-forecast",
        limitation:
          "Trend on asking prices, not transaction prices; sparse history returns insufficient_data.",
      },
      {
        vision: "You are eligible for financing",
        status: "implemented_indicator_only",
        evidence: "GET /api/climatefinance/credit-score and /api/vision/credit-assessment",
        limitation:
          "Composite indicator, not a lender decision; historical yield requires harvest records.",
      },
      {
        vision: "Insurance payout approved",
        status: "partial",
        evidence: "GET /api/vision/claims/:id/assessment",
        limitation:
          "Weather trigger is real; satellite/assessor verification and automated settlement are not connected.",
      },
      {
        vision: "Banks see farm quality, historical yield, water, climate and market risk",
        status: "implemented_with_records",
        evidence: "GET /api/vision/credit-assessment",
        limitation:
          "Each factor requires stored records; missing factors are reported, not invented.",
      },
      {
        vision: "Insurers automate weather and satellite verification",
        status: "partial",
        evidence: "Weather trigger assessment",
        limitation: "Satellite verification is unavailable; no insurer ledger or automated adjudication.",
      },
      {
        vision: "Corporations predict future production and regional shortages",
        status: "partial",
        evidence: "Market orders plus county food-security forecast",
        limitation: "No production-forecast model and no verified supply-chain feed.",
      },
      {
        vision: "Investors see farms impacted, food produced, water restored, carbon stored",
        status: "implemented_with_records",
        evidence: "GET /api/vision/impact",
        limitation:
          "Computed from records only; no independent outcome study or audit.",
      },
      {
        vision: "Carbon markets verify trees and carbon with satellites and AI",
        status: "external_required",
        evidence: "Internal MRV records and manual registry IDs",
        limitation:
          "No satellite imagery pipeline, registry API or independent audit.",
      },
      {
        vision: "Operate across the continent at scale",
        status: "external_required",
        evidence: "Multi-tenant schema and country fields",
        limitation:
          "One demo tenant in Kenya; 5 million farmers and 20 countries remain future targets.",
      },
      {
        vision: "99.99% predictive accuracy",
        status: "not_claimed",
        evidence: "docs/claims-and-evidence.md",
        limitation: "No universal accuracy figure is claimed or measurable.",
      },
    ];

    return {
      generatedAt: new Date().toISOString(),
      overall: "not_fully_aligned",
      truthRule:
        "A vision statement is only complete when its acceptance evidence is produced and reviewed. Code alone is not validation.",
      closedByThisBuild: items
        .filter((item) => item.status.startsWith("implemented"))
        .map((item) => item.vision),
      externalDependencies: items
        .filter((item) => ["partial", "external_required", "not_claimed"].includes(item.status))
        .map((item) => ({ vision: item.vision, limitation: item.limitation })),
      items,
    };
  }

  /** Records a harvest yield, the only accepted basis for historical yield. */
  async createYieldRecord(tenantId: string, data: Record<string, unknown>) {
    const yieldKg = Number(data.yieldKg ?? 0);
    const areaHa = Number(data.areaHa ?? 0);
    if (!Number.isFinite(yieldKg) || yieldKg < 0) {
      throw new BadRequestException("yieldKg must be a non-negative number");
    }
    if (!Number.isFinite(areaHa) || areaHa < 0) {
      throw new BadRequestException("areaHa must be a non-negative number");
    }
    return this.prisma.yieldRecord.create({
      data: {
        tenantId,
        farmerId: data.farmerId ? String(data.farmerId) : null,
        fieldId: data.fieldId ? String(data.fieldId) : null,
        crop: String(data.crop ?? "Maize"),
        season: data.season ? String(data.season) : null,
        areaHa,
        yieldKg,
        harvestedAt: data.harvestedAt
          ? new Date(String(data.harvestedAt))
          : new Date(),
        metadata: (data.metadata as object | undefined) ?? undefined,
      },
    });
  }

  async getYieldRecords(tenantId: string, farmerId?: string) {
    return this.prisma.yieldRecord.findMany({
      where: { tenantId, ...(farmerId ? { farmerId } : {}) },
      orderBy: { harvestedAt: "desc" },
      take: 200,
    });
  }
}
