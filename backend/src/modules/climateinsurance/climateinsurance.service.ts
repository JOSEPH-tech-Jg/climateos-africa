import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { VisionService } from "../vision/vision.service";

@Injectable()
export class ClimateInsuranceService {
  constructor(
    private prisma: PrismaService,
    private readonly vision: VisionService,
  ) {}

  async getCropPolicies(tenantId: string) {
    return this.prisma.cropInsurancePolicy.findMany({ where: { tenantId }, take: 50 });
  }

  async createCropPolicy(data: any) {
    return this.prisma.cropInsurancePolicy.create({ data });
  }

  async getLivestockPolicies(tenantId: string) {
    return this.prisma.livestockInsurancePolicy.findMany({ where: { tenantId }, take: 50 });
  }

  async createLivestockPolicy(data: any) {
    return this.prisma.livestockInsurancePolicy.create({ data });
  }

  async getPropertyPolicies(tenantId: string) {
    return this.prisma.propertyInsurancePolicy.findMany({ where: { tenantId }, take: 50 });
  }

  async createPropertyPolicy(data: any) {
    return this.prisma.propertyInsurancePolicy.create({ data });
  }

  async getClaims(tenantId: string) {
    return this.prisma.insuranceClaim.findMany({ where: { tenantId }, take: 50 });
  }

  async createClaim(data: any) {
    return this.prisma.insuranceClaim.create({ data });
  }

  async assessClaim(tenantId: string, claimId: string) {
    return this.vision.claimAssessment(tenantId, claimId);
  }

  /**
   * Answers "which farmers have the lowest drought risk?" with a purpose-limited,
   * county-level screening assessment. It is explicitly not an underwriting
   * decision and is not a validated farm-level model.
   */
  async getDroughtRisk(
    tenantId: string,
    role: string,
    limit = 25,
  ) {
    const take = Math.min(100, Math.max(1, Math.round(limit)));
    const [farmers, scores, alerts, policies] = await Promise.all([
      this.prisma.farmer.findMany({ where: { tenantId }, take: 500 }),
      this.prisma.countyClimateScore.findMany({ where: { tenantId }, take: 100 }),
      this.prisma.alerts.findMany({ where: { tenantId }, take: 200 }),
      this.prisma.insurancePolicy.findMany({ where: { tenantId }, take: 200 }),
    ]);

    const scoreByCounty = new Map(
      scores
        .filter((row) => row.county)
        .map((row) => [row.county as string, row.score ?? null]),
    );
    const alertByCounty = new Map<string, number>();
    for (const alert of alerts) {
      if (!alert.county) continue;
      alertByCounty.set(alert.county, (alertByCounty.get(alert.county) ?? 0) + 1);
    }
    const identificationAllowed = ["admin", "lender", "insurer"].includes(role);

    const rows = farmers.map((farmer) => {
      const climateScore = scoreByCounty.get(farmer.county) ?? null;
      const alertCount = alertByCounty.get(farmer.county) ?? 0;
      if (climateScore === null) {
        return {
          farmerId: farmer.id,
          farmerName: identificationAllowed ? farmer.name : null,
          county: farmer.county,
          riskScore: null,
          riskBand: "insufficient_data",
          climateScore: null,
          recentAlertCount: alertCount,
          basis: "county climate score not recorded",
        };
      }
      const alertPenalty = Math.min(20, alertCount * 5);
      const riskScore = Math.round(
        Math.max(0, Math.min(100, 100 - climateScore + alertPenalty)),
      );
      return {
        farmerId: farmer.id,
        farmerName: identificationAllowed ? farmer.name : null,
        county: farmer.county,
        riskScore,
        riskBand:
          riskScore >= 70 ? "high" : riskScore >= 40 ? "moderate" : "low",
        climateScore,
        recentAlertCount: alertCount,
        basis: "county climate score + recent county alert count",
      };
    });

    const assessed = rows.filter((row) => row.riskScore !== null);
    const insufficient = rows.filter((row) => row.riskScore === null);
    const ordered = [
      ...assessed.sort((a, b) => (a.riskScore as number) - (b.riskScore as number)),
      ...insufficient,
    ].slice(0, take);

    const activePolicies = policies.filter((policy) =>
      ["active", "issued", "in_force"].includes(policy.status),
    );

    return {
      generatedAt: new Date().toISOString(),
      status: assessed.length ? "screening" : "insufficient_data",
      purpose: "decision_support_only_not_underwriting",
      validated: false,
      model: {
        name: "county-drought-proxy",
        version: "0.1.0",
        method:
          "Farmer county linked to a tenant-entered county climate score, plus a capped penalty for recent county alerts.",
        limitations: [
          "No farm-level soil, irrigation, crop-stage or satellite biomass data is included.",
          "The county climate score is tenant-entered and may be stale or incomplete.",
          "Not calibrated, independently validated, or approved by an insurer.",
        ],
      },
      summary: {
        farmersAssessed: assessed.length,
        farmersWithoutCountyScore: insufficient.length,
        activePolicies: activePolicies.length,
        lowestRiskFarmers: ordered
          .filter((row) => row.riskBand === "low")
          .slice(0, 5)
          .map((row) => row.farmerId),
      },
      farmers: ordered,
      dataCoverage: {
        totalFarmers: rows.length,
        countiesWithScore: scoreByCounty.size,
        identificationShown: identificationAllowed,
      },
      humanReviewRequired: true,
      caveats: [
        "This is a screening aid, not a lender or insurer decision.",
        "Farmer identifiers are masked for roles that do not need them for this purpose.",
        "Do not use this output to decline cover, set a premium, or target individuals without human review and applicable consent.",
      ],
    };
  }

  async getRiskSummary(tenantId: string) {
    const [policies, claims, scores] = await Promise.all([
      this.prisma.insurancePolicy.findMany({ where: { tenantId }, take: 200 }),
      this.prisma.insuranceClaim.findMany({ where: { tenantId }, take: 200 }),
      this.prisma.countyClimateScore.findMany({ where: { tenantId }, take: 100 }),
    ]);
    const active = policies.filter((policy) =>
      ["active", "issued", "in_force"].includes(policy.status),
    );
    return {
      generatedAt: new Date().toISOString(),
      policies: {
        total: policies.length,
        active: active.length,
        coverageSum: active.reduce((sum, policy) => sum + (policy.coverage ?? 0), 0),
        premiumSum: active.reduce((sum, policy) => sum + (policy.premium ?? 0), 0),
        currency: policies[0]?.currency ?? "KES",
      },
      claims: {
        total: claims.length,
        submitted: claims.filter((claim) => claim.status === "submitted").length,
        approved: claims.filter((claim) => claim.status === "approved").length,
        amountRequested: claims.reduce((sum, claim) => sum + (claim.amount ?? 0), 0),
      },
      countyScores: scores.length,
      note:
        "Totals describe records in this workspace. Payout settlement is not connected to an insurer ledger.",
    };
  }
}
