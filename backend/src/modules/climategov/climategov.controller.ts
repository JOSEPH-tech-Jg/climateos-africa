import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Tenant } from "../../common/decorators/tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { GOVERNMENT_ROLES } from "../../common/roles";
import { ClimateGovService } from "./climategov.service";

@Controller("climategov")
@Roles(...GOVERNMENT_ROLES)
export class ClimateGovController {
  constructor(private readonly service: ClimateGovService) {}

  @Get("food-security/outlook")
  async foodSecurityOutlook(
    @Tenant() tenantId: string,
    @Query("horizonDays") horizonDays = "180",
  ) {
    return this.service.getFoodSecurityOutlook(
      tenantId,
      Number(horizonDays) || 180,
    );
  }

  @Get("food-security/forecast")
  async foodSecurityForecast(
    @Tenant() tenantId: string,
    @Query("horizonDays") horizonDays = "180",
  ) {
    return this.service.getFoodSecurityForecast(
      tenantId,
      Number(horizonDays) || 180,
    );
  }

  @Get("national/food-security")
  async getNationalFoodSecurity(@Tenant() tenantId: string) {
    return this.service.getNationalFoodSecurity(tenantId);
  }

  @Post("national/food-security")
  async createNationalFoodSecurity(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createNationalFoodSecurity(data);
  }

  @Get("national/climate")
  async getNationalClimate(@Tenant() tenantId: string) {
    return this.service.getNationalClimate(tenantId);
  }

  @Post("national/climate")
  async createNationalClimate(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createNationalClimate(data);
  }

  @Get("national/risk")
  async getNationalRisk(@Tenant() tenantId: string) {
    return this.service.getNationalRisk(tenantId);
  }

  @Post("national/risk")
  async createNationalRisk(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createNationalRisk(data);
  }

  @Get("county/climate-score")
  async getCountyClimateScores(@Tenant() tenantId: string) {
    return this.service.getCountyClimateScores(tenantId);
  }

  @Post("county/climate-score")
  async createCountyClimateScore(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCountyClimateScore(data);
  }

  @Get("county/food-security")
  async getCountyFoodSecurity(@Tenant() tenantId: string) {
    return this.service.getCountyFoodSecurity(tenantId);
  }

  @Post("county/food-security")
  async createCountyFoodSecurity(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCountyFoodSecurity(data);
  }

  @Get("county/resilience-score")
  async getCountyResilienceScores(@Tenant() tenantId: string) {
    return this.service.getCountyResilienceScores(tenantId);
  }

  @Post("county/resilience-score")
  async createCountyResilienceScore(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCountyResilienceScore(data);
  }

  @Get("emergency-plans")
  async getEmergencyPlans(@Tenant() tenantId: string) {
    return this.service.getEmergencyPlans(tenantId);
  }

  @Post("emergency-plans")
  async createEmergencyPlan(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createEmergencyPlan(data);
  }

  @Get("resource-allocations")
  async getResourceAllocations(@Tenant() tenantId: string) {
    return this.service.getResourceAllocations(tenantId);
  }

  @Post("resource-allocations")
  async allocateResources(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.allocateResources(data);
  }

  @Get("humanitarian-targets")
  async getHumanitarianTargets(@Tenant() tenantId: string) {
    return this.service.getHumanitarianTargets(tenantId);
  }

  @Post("humanitarian-targets")
  async targetHumanitarian(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.targetHumanitarian(data);
  }

  @Get("policy-simulations")
  async getPolicySimulations(@Tenant() tenantId: string) {
    return this.service.getPolicySimulations(tenantId);
  }

  @Post("policy-simulations")
  async simulatePolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.simulatePolicy(data);
  }

  @Get("economic-impact-forecasts")
  async getEconomicImpactForecasts(@Tenant() tenantId: string) {
    return this.service.getEconomicImpactForecasts(tenantId);
  }

  @Post("economic-impact-forecasts")
  async forecastEconomicImpact(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.forecastEconomicImpact(data);
  }

  @Get("adaptation-plans")
  async getAdaptationPlans(@Tenant() tenantId: string) {
    return this.service.getAdaptationPlans(tenantId);
  }

  @Post("adaptation-plans")
  async createAdaptationPlan(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createAdaptationPlan(data);
  }
}
