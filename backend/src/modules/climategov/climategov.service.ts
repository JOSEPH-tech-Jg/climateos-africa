import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { VisionService } from '../vision/vision.service';

@Injectable()
export class ClimateGovService {
  constructor(
    private prisma: PrismaService,
    private readonly vision: VisionService,
  ) {}

  async getNationalFoodSecurity(tenantId: string) {
    return this.prisma.nationalFoodSecurityDashboard.findMany({ where: { tenantId }, take: 50 });
  }

  async createNationalFoodSecurity(data: any) {
    return this.prisma.nationalFoodSecurityDashboard.create({ data });
  }

  async getNationalClimate(tenantId: string) {
    return this.prisma.nationalClimateDashboard.findMany({ where: { tenantId }, take: 50 });
  }

  async createNationalClimate(data: any) {
    return this.prisma.nationalClimateDashboard.create({ data });
  }

  async getNationalRisk(tenantId: string) {
    return this.prisma.nationalRiskDashboard.findMany({ where: { tenantId }, take: 50 });
  }

  async createNationalRisk(data: any) {
    return this.prisma.nationalRiskDashboard.create({ data });
  }

  async getCountyClimateScores(tenantId: string) {
    return this.prisma.countyClimateScore.findMany({ where: { tenantId }, take: 50 });
  }

  async createCountyClimateScore(data: any) {
    return this.prisma.countyClimateScore.create({ data });
  }

  async getCountyFoodSecurity(tenantId: string) {
    return this.prisma.countyFoodSecurityScore.findMany({ where: { tenantId }, take: 50 });
  }

  async createCountyFoodSecurity(data: any) {
    return this.prisma.countyFoodSecurityScore.create({ data });
  }

  async getCountyResilienceScores(tenantId: string) {
    return this.prisma.countyResilienceScore.findMany({ where: { tenantId }, take: 50 });
  }

  async createCountyResilienceScore(data: any) {
    return this.prisma.countyResilienceScore.create({ data });
  }

  async getEmergencyPlans(tenantId: string) {
    return this.prisma.emergencyPlan.findMany({ where: { tenantId }, take: 50 });
  }

  async createEmergencyPlan(data: any) {
    return this.prisma.emergencyPlan.create({ data });
  }

  async getResourceAllocations(tenantId: string) {
    return this.prisma.resourceAllocation.findMany({ where: { tenantId }, take: 50 });
  }

  async allocateResources(data: any) {
    return this.prisma.resourceAllocation.create({ data });
  }

  async getHumanitarianTargets(tenantId: string) {
    return this.prisma.humanitarianTarget.findMany({ where: { tenantId }, take: 50 });
  }

  async targetHumanitarian(data: any) {
    return this.prisma.humanitarianTarget.create({ data });
  }

  async getPolicySimulations(tenantId: string) {
    return this.prisma.climatePolicySimulation.findMany({ where: { tenantId }, take: 50 });
  }

  async simulatePolicy(data: any) {
    return this.prisma.climatePolicySimulation.create({ data });
  }

  async getEconomicImpactForecasts(tenantId: string) {
    return this.prisma.economicImpactForecast.findMany({ where: { tenantId }, take: 50 });
  }

  async forecastEconomicImpact(data: any) {
    return this.prisma.economicImpactForecast.create({ data });
  }

  async getAdaptationPlans(tenantId: string) {
    return this.prisma.adaptationPlan.findMany({ where: { tenantId }, take: 50 });
  }

  async createAdaptationPlan(data: any) {
    return this.prisma.adaptationPlan.create({ data });
  }

  async getFoodSecurityForecast(tenantId: string, horizonDays = 180) {
    return this.vision.foodSecurityForecast(tenantId, horizonDays);
  }

  /**
   * Answers "which counties may face food shortages in the next six months?"
   * using the county food-security records the tenant has entered. If coverage
   * is missing the endpoint says so instead of inventing a ranking.
   */
  async getFoodSecurityOutlook(tenantId: string, horizonDays = 180) {
    const horizon = Math.min(365, Math.max(30, Math.round(horizonDays)));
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
        take: 100,
      }),
    ]);

    const alertCounts = new Map<string, number>();
    for (const alert of alerts) {
      if (!alert.county) continue;
      alertCounts.set(alert.county, (alertCounts.get(alert.county) ?? 0) + 1);
    }

    const climateByCounty = new Map(
      climateScores
        .filter((row) => row.county)
        .map((row) => [row.county as string, row.score ?? 0]),
    );

    const counties = foodScores
      .filter((row) => row.county)
      .map((row) => {
        const score = Math.max(0, Math.min(100, row.score ?? 0));
        const band =
          score >= 70 ? "high" : score >= 40 ? "moderate" : "low";
        return {
          county: row.county,
          riskScore: Math.round(score),
          riskBand: band,
          climateScore: climateByCounty.get(row.county as string) ?? null,
          recentAlertCount: alertCounts.get(row.county as string) ?? 0,
          lastUpdated: row.updatedAt,
          drivers:
            (row.metadata as Record<string, unknown> | null)?.drivers ?? null,
        };
      })
      .sort((a, b) => b.riskScore - a.riskScore);

    const missingCounties = [...climateByCounty.keys()].filter(
      (county) => !counties.some((row) => row.county === county),
    );

    if (counties.length === 0) {
      return {
        horizonDays: horizon,
        generatedAt: new Date().toISOString(),
        status: "insufficient_data" as const,
        answer:
          "No county food-security assessments are recorded for this workspace, so ClimateOS cannot rank counties. Enter a county assessment or connect an approved data source.",
        counties: [],
        coverage: {
          countiesWithAssessment: 0,
          countiesWithClimateData: climateByCounty.size,
          missingCounties,
        },
        method: "none",
        uncertainty:
          "Absence of records is not evidence that food security is stable.",
        humanReviewRequired: true,
        caveats: [
          "This endpoint does not forecast food shortages without county assessment records.",
          "County scores must be reviewed by a qualified analyst or authority before use in planning.",
        ],
      };
    }

    const highRisk = counties.filter((row) => row.riskBand === "high");
    return {
      horizonDays: horizon,
      generatedAt: new Date().toISOString(),
      status: "assessed" as const,
      answer: highRisk.length
        ? `${highRisk.length} of ${counties.length} assessed counties are in the high-risk band for the next ${horizon} days: ${highRisk
            .slice(0, 5)
            .map((row) => row.county)
            .join(", ")}.`
        : `No assessed county is currently in the high-risk band. ${counties.length} counties have an assessment.`,
      counties,
      coverage: {
        countiesWithAssessment: counties.length,
        countiesWithClimateData: climateByCounty.size,
        missingCounties,
        note:
          "Coverage is limited to records in this tenant. It is not a national census or an official classification.",
      },
      method:
        "County food-security risk records entered or imported by the tenant, with recent alert counts as context.",
      uncertainty:
        "Scores are only as good as the underlying county assessment. This is not an independently validated food-security forecasting model.",
      humanReviewRequired: true,
      caveats: [
        "Counties without an assessment are not assumed safe.",
        "Do not publish this ranking as an official shortage classification without authority review.",
        "The six-month horizon is a planning window, not a daily forecast.",
      ],
    };
  }
}
