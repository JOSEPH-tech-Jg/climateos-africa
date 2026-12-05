import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateWaterService {
  constructor(private prisma: PrismaService) {}

  async getRiverMonitoring(tenantId: string) {
    return this.prisma.riverMonitoring.findMany({ where: { tenantId }, take: 50 });
  }

  async recordRiverMonitoring(data: any) {
    return this.prisma.riverMonitoring.create({ data });
  }

  async getDamMonitoring(tenantId: string) {
    return this.prisma.damMonitoring.findMany({ where: { tenantId }, take: 50 });
  }

  async recordDamMonitoring(data: any) {
    return this.prisma.damMonitoring.create({ data });
  }

  async getBoreholeMonitoring(tenantId: string) {
    return this.prisma.boreholeMonitoring.findMany({ where: { tenantId }, take: 50 });
  }

  async recordBoreholeMonitoring(data: any) {
    return this.prisma.boreholeMonitoring.create({ data });
  }

  async getReservoirMonitoring(tenantId: string) {
    return this.prisma.reservoirMonitoring.findMany({ where: { tenantId }, take: 50 });
  }

  async recordReservoirMonitoring(data: any) {
    return this.prisma.reservoirMonitoring.create({ data });
  }

  async getIrrigation(tenantId: string) {
    return this.prisma.irrigationRecord.findMany({ where: { tenantId }, take: 50 });
  }

  async recordIrrigation(data: any) {
    return this.prisma.irrigationRecord.create({ data });
  }

  async getWaterAllocations(tenantId: string) {
    return this.prisma.waterAllocation.findMany({ where: { tenantId }, take: 50 });
  }

  async allocateWater(data: any) {
    return this.prisma.waterAllocation.create({ data });
  }

  async getWaterRiskAnalyses(tenantId: string) {
    return this.prisma.waterRiskAnalysis.findMany({ where: { tenantId }, take: 50 });
  }

  async analyzeWaterRisk(data: any) {
    return this.prisma.waterRiskAnalysis.create({ data });
  }

  async getWaterShortagePredictions(tenantId: string) {
    return this.prisma.waterShortagePrediction.findMany({ where: { tenantId }, take: 50 });
  }

  async predictWaterShortage(data: any) {
    return this.prisma.waterShortagePrediction.create({ data });
  }

  async getWaterDemandForecasts(tenantId: string) {
    return this.prisma.waterDemandForecast.findMany({ where: { tenantId }, take: 50 });
  }

  async forecastWaterDemand(data: any) {
    return this.prisma.waterDemandForecast.create({ data });
  }
}
