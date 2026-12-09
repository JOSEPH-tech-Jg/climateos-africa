import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { AiService } from "../../integrations/ai/ai.service";
import { VisionService } from "../vision/vision.service";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";

@Injectable()
export class ClimateShieldService {
  constructor(
    private prisma: PrismaService,
    private readonly ai: AiService,
    private readonly vision: VisionService,
  ) {}

  async getFarms(tenantId: string) {
    return this.prisma.farm.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async getFarmers(tenantId: string) {
    return this.prisma.farmer.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async createFarm(data: any) {
    return this.prisma.farm.create({ data });
  }

  async getFields(tenantId: string) {
    return this.prisma.field.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async createField(data: any) {
    return this.prisma.field.create({ data });
  }

  async getAdvisories(tenantId: string) {
    return this.prisma.alerts.findMany({
      where: { tenantId, alertType: "advisory" },
      orderBy: { issuedAt: "desc" },
      take: 50,
    });
  }

  async createAdvisory(data: any) {
    return this.prisma.alerts.create({ data });
  }

  async getProfile(tenantId: string, user: AuthUser) {
    const [farmer, farms, fields] = await Promise.all([
      this.prisma.farmer.findFirst({ where: { tenantId, userId: user.id } }),
      this.prisma.farm.findMany({ where: { tenantId }, take: 20 }),
      this.prisma.field.findMany({ where: { tenantId }, take: 50 }),
    ]);
    return {
      user: {
        id: user.id,
        fullName: user.fullName ?? null,
        email: user.email,
        role: user.role,
        language: user.language ?? "en",
      },
      farmer,
      farms,
      fields,
      completeness: {
        hasFarmerProfile: Boolean(farmer),
        farmCount: farms.length,
        fieldCount: fields.length,
        missing: [
          ...(farmer ? [] : ["farmer profile"]),
          ...(farms.length ? [] : ["at least one farm"]),
          ...(fields.length ? [] : ["at least one field"]),
        ],
      },
    };
  }

  /**
   * Answers "what crop should I plant next season?" with options,
   * assumptions, uncertainty and a farmer-decides boundary. This is not an
   * agronomist-reviewed recommendation unless a partner advisory exists.
   */
  async getCropAdvice(
    tenantId: string,
    input: { county?: string; crop?: string; season?: string; language?: "en" | "sw" },
  ) {
    const county = input.county ?? "Nairobi";
    const crop = input.crop ?? "Maize";
    const language = input.language === "sw" ? "sw" : "en";
    const [advice, recommendation] = await Promise.all([
      this.ai.advise({ county, crop, lang: language }),
      this.vision.cropRecommendation(tenantId, {
        county,
        crop,
        season: input.season,
        language,
      }),
    ]);

    const options = [
      {
        option: `${crop} with a short-maturity, drought-tolerant variety`,
        tradeoff:
          "Lower yield potential than a full-season variety, but better chance of maturing if the rains end early.",
        bestWhen: "Forecast rainfall is below normal or the planting window is already late.",
      },
      {
        option: "Staggered planting across two windows",
        tradeoff:
          "Spreads risk but needs more labour and seed; not suitable if the field is too small.",
        bestWhen: "Rain onset is uncertain and the farm can manage two plantings.",
      },
      {
        option: "A different low-water crop or intercrop",
        tradeoff:
          "May reduce water stress but can change market access, labour and nutrition outcomes.",
        bestWhen: "Soil moisture is persistently low and irrigation is unavailable.",
      },
    ];

    return {
      county,
      crop,
      season: input.season ?? "next season",
      generatedAt: new Date().toISOString(),
      source: advice.source,
      confidence: advice.confidence,
      guidance: advice.answer,
      recommendation,
      options,
      assumptions: [
        "No farm-level soil test, seed catalogue or input price is connected to this answer.",
        "The answer uses county-level weather context and rule-based guidance.",
        "Market demand and contract availability are not included.",
      ],
      uncertainty:
        advice.source === "rules"
          ? "Rule-based guidance, not a validated crop model. It should be checked with a local extension officer."
          : "Model-generated guidance can be wrong; verify with a local extension officer.",
      farmerDecides: true,
      boundary:
        "ClimateOS provides options and trade-offs. The farmer makes the planting decision and bears the outcome.",
      evidence: {
        adviceModel: advice.source,
        sources: advice.sources,
        validatedModel: false,
      },
    };
  }
}
