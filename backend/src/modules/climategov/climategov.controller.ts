import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateGovService } from './climategov.service';

@Controller('climategov')
export class ClimateGovController {
  constructor(private readonly service: ClimateGovService) {}

  @Get('national/food-security')
  async getNationalFoodSecurity(@Query('tenantId') tenantId: string) {
    return this.service.getNationalFoodSecurity(tenantId);
  }

  @Post('national/food-security')
  async createNationalFoodSecurity(@Body() data: any) {
    return this.service.createNationalFoodSecurity(data);
  }

  @Get('national/climate')
  async getNationalClimate(@Query('tenantId') tenantId: string) {
    return this.service.getNationalClimate(tenantId);
  }

  @Post('national/climate')
  async createNationalClimate(@Body() data: any) {
    return this.service.createNationalClimate(data);
  }

  @Get('national/risk')
  async getNationalRisk(@Query('tenantId') tenantId: string) {
    return this.service.getNationalRisk(tenantId);
  }

  @Post('national/risk')
  async createNationalRisk(@Body() data: any) {
    return this.service.createNationalRisk(data);
  }

  @Get('county/climate-score')
  async getCountyClimateScores(@Query('tenantId') tenantId: string) {
    return this.service.getCountyClimateScores(tenantId);
  }

  @Post('county/climate-score')
  async createCountyClimateScore(@Body() data: any) {
    return this.service.createCountyClimateScore(data);
  }

  @Get('county/food-security')
  async getCountyFoodSecurity(@Query('tenantId') tenantId: string) {
    return this.service.getCountyFoodSecurity(tenantId);
  }

  @Post('county/food-security')
  async createCountyFoodSecurity(@Body() data: any) {
    return this.service.createCountyFoodSecurity(data);
  }

  @Get('county/resilience-score')
  async getCountyResilienceScores(@Query('tenantId') tenantId: string) {
    return this.service.getCountyResilienceScores(tenantId);
  }

  @Post('county/resilience-score')
  async createCountyResilienceScore(@Body() data: any) {
    return this.service.createCountyResilienceScore(data);
  }

  @Get('emergency-plans')
  async getEmergencyPlans(@Query('tenantId') tenantId: string) {
    return this.service.getEmergencyPlans(tenantId);
  }

  @Post('emergency-plans')
  async createEmergencyPlan(@Body() data: any) {
    return this.service.createEmergencyPlan(data);
  }

  @Get('resource-allocations')
  async getResourceAllocations(@Query('tenantId') tenantId: string) {
    return this.service.getResourceAllocations(tenantId);
  }

  @Post('resource-allocations')
  async allocateResources(@Body() data: any) {
    return this.service.allocateResources(data);
  }

  @Get('humanitarian-targets')
  async getHumanitarianTargets(@Query('tenantId') tenantId: string) {
    return this.service.getHumanitarianTargets(tenantId);
  }

  @Post('humanitarian-targets')
  async targetHumanitarian(@Body() data: any) {
    return this.service.targetHumanitarian(data);
  }

  @Get('policy-simulations')
  async getPolicySimulations(@Query('tenantId') tenantId: string) {
    return this.service.getPolicySimulations(tenantId);
  }

  @Post('policy-simulations')
  async simulatePolicy(@Body() data: any) {
    return this.service.simulatePolicy(data);
  }

  @Get('economic-impact-forecasts')
  async getEconomicImpactForecasts(@Query('tenantId') tenantId: string) {
    return this.service.getEconomicImpactForecasts(tenantId);
  }

  @Post('economic-impact-forecasts')
  async forecastEconomicImpact(@Body() data: any) {
    return this.service.forecastEconomicImpact(data);
  }

  @Get('adaptation-plans')
  async getAdaptationPlans(@Query('tenantId') tenantId: string) {
    return this.service.getAdaptationPlans(tenantId);
  }

  @Post('adaptation-plans')
  async createAdaptationPlan(@Body() data: any) {
    return this.service.createAdaptationPlan(data);
  }
}
