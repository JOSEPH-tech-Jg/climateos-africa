import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateGovService {
  constructor(private prisma: PrismaService) {}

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
}
