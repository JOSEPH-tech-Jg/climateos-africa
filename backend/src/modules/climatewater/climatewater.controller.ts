import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateWaterService } from './climatewater.service';

@Controller('climatewater')
export class ClimateWaterController {
  constructor(private readonly service: ClimateWaterService) {}

  @Get('river-monitoring')
  async getRiverMonitoring(@Query('tenantId') tenantId: string) {
    return this.service.getRiverMonitoring(tenantId);
  }

  @Post('river-monitoring')
  async recordRiverMonitoring(@Body() data: any) {
    return this.service.recordRiverMonitoring(data);
  }

  @Get('dam-monitoring')
  async getDamMonitoring(@Query('tenantId') tenantId: string) {
    return this.service.getDamMonitoring(tenantId);
  }

  @Post('dam-monitoring')
  async recordDamMonitoring(@Body() data: any) {
    return this.service.recordDamMonitoring(data);
  }

  @Get('borehole-monitoring')
  async getBoreholeMonitoring(@Query('tenantId') tenantId: string) {
    return this.service.getBoreholeMonitoring(tenantId);
  }

  @Post('borehole-monitoring')
  async recordBoreholeMonitoring(@Body() data: any) {
    return this.service.recordBoreholeMonitoring(data);
  }

  @Get('reservoir-monitoring')
  async getReservoirMonitoring(@Query('tenantId') tenantId: string) {
    return this.service.getReservoirMonitoring(tenantId);
  }

  @Post('reservoir-monitoring')
  async recordReservoirMonitoring(@Body() data: any) {
    return this.service.recordReservoirMonitoring(data);
  }

  @Get('irrigation')
  async getIrrigation(@Query('tenantId') tenantId: string) {
    return this.service.getIrrigation(tenantId);
  }

  @Post('irrigation')
  async recordIrrigation(@Body() data: any) {
    return this.service.recordIrrigation(data);
  }

  @Get('allocations')
  async getWaterAllocations(@Query('tenantId') tenantId: string) {
    return this.service.getWaterAllocations(tenantId);
  }

  @Post('allocations')
  async allocateWater(@Body() data: any) {
    return this.service.allocateWater(data);
  }

  @Get('risk-analyses')
  async getWaterRiskAnalyses(@Query('tenantId') tenantId: string) {
    return this.service.getWaterRiskAnalyses(tenantId);
  }

  @Post('risk-analyses')
  async analyzeWaterRisk(@Body() data: any) {
    return this.service.analyzeWaterRisk(data);
  }

  @Get('shortage-predictions')
  async getWaterShortagePredictions(@Query('tenantId') tenantId: string) {
    return this.service.getWaterShortagePredictions(tenantId);
  }

  @Post('shortage-predictions')
  async predictWaterShortage(@Body() data: any) {
    return this.service.predictWaterShortage(data);
  }

  @Get('demand-forecasts')
  async getWaterDemandForecasts(@Query('tenantId') tenantId: string) {
    return this.service.getWaterDemandForecasts(tenantId);
  }

  @Post('demand-forecasts')
  async forecastWaterDemand(@Body() data: any) {
    return this.service.forecastWaterDemand(data);
  }
}
