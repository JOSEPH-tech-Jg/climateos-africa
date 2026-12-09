import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Tenant } from "../../common/decorators/tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { Public } from "../../common/decorators/public.decorator";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";
import {
  ALL_ROLES,
  CLIMATE_READ_ROLES,
  FINANCE_READ_ROLES,
  GOVERNMENT_ROLES,
  MARKET_READ_ROLES,
} from "../../common/roles";
import { VisionService } from "./vision.service";

@Controller("vision")
export class VisionController {
  constructor(private readonly service: VisionService) {}

  @Get("seasonal-outlook")
  @Roles(...CLIMATE_READ_ROLES)
  async seasonalOutlook(
    @Tenant() tenantId: string,
    @Query("county") county = "Nairobi",
    @Query("horizonDays") horizonDays = "90",
  ) {
    return this.service.seasonalOutlook(
      tenantId,
      county,
      Number(horizonDays) || 90,
    );
  }

  @Get("crop-recommendation")
  @Roles(...CLIMATE_READ_ROLES)
  async cropRecommendation(
    @Tenant() tenantId: string,
    @Query("county") county?: string,
    @Query("crop") crop?: string,
    @Query("season") season?: string,
    @Query("lang") lang?: string,
  ) {
    return this.service.cropRecommendation(tenantId, {
      county,
      crop,
      season,
      language: lang === "sw" ? "sw" : "en",
    });
  }

  @Get("price-forecast")
  @Roles(...MARKET_READ_ROLES)
  async priceForecast(
    @Tenant() tenantId: string,
    @Query("commodity") commodity = "Maize",
    @Query("horizonDays") horizonDays = "30",
  ) {
    return this.service.priceForecast(
      tenantId,
      commodity,
      Number(horizonDays) || 30,
    );
  }

  @Get("credit-assessment")
  @Roles(...FINANCE_READ_ROLES)
  async creditAssessment(
    @Tenant() tenantId: string,
    @CurrentUser() user: AuthUser,
    @Query("farmerId") farmerId?: string,
  ) {
    return this.service.creditAssessment(tenantId, user, farmerId);
  }

  @Get("claims/:id/assessment")
  @Roles(...FINANCE_READ_ROLES)
  async claimAssessment(
    @Tenant() tenantId: string,
    @Param("id") id: string,
  ) {
    return this.service.claimAssessment(tenantId, id);
  }

  @Get("impact")
  @Roles(...ALL_ROLES)
  async impact(@Tenant() tenantId: string) {
    return this.service.impactMetrics(tenantId);
  }

  @Get("food-security-forecast")
  @Roles(...GOVERNMENT_ROLES)
  async foodSecurityForecast(
    @Tenant() tenantId: string,
    @Query("horizonDays") horizonDays = "180",
  ) {
    return this.service.foodSecurityForecast(
      tenantId,
      Number(horizonDays) || 180,
    );
  }

  @Get("alignment")
  @Public()
  alignment() {
    return this.service.alignment();
  }

  @Get("satellite-status")
  @Public()
  satelliteStatus() {
    return this.service.satelliteStatus();
  }

  @Get("yields")
  @Roles(...ALL_ROLES)
  async getYields(
    @Tenant() tenantId: string,
    @Query("farmerId") farmerId?: string,
  ) {
    return this.service.getYieldRecords(tenantId, farmerId);
  }

  @Post("yields")
  @Roles(...ALL_ROLES)
  async createYield(
    @Tenant() tenantId: string,
    @Body(SanitizeRecordPipe) data: Record<string, unknown>,
  ) {
    return this.service.createYieldRecord(tenantId, data);
  }
}
