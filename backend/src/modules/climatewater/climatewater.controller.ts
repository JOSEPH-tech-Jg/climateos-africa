import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { WATER_ROLES } from '../../common/roles';
import { ClimateWaterService } from './climatewater.service';

@Controller('climatewater')
@Roles(...WATER_ROLES)
export class ClimateWaterController {
  constructor(private readonly service: ClimateWaterService) {}

  @Get('river-monitoring')
  async getRiverMonitoring(@Tenant() tenantId: string) {
    return this.service.getRiverMonitoring(tenantId);
  }

  @Post('river-monitoring')
  async recordRiverMonitoring(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordRiverMonitoring(data);
  }

  @Get('dam-monitoring')
  async getDamMonitoring(@Tenant() tenantId: string) {
    return this.service.getDamMonitoring(tenantId);
  }

  @Post('dam-monitoring')
  async recordDamMonitoring(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordDamMonitoring(data);
  }

  @Get('borehole-monitoring')
  async getBoreholeMonitoring(@Tenant() tenantId: string) {
    return this.service.getBoreholeMonitoring(tenantId);
  }

  @Post('borehole-monitoring')
  async recordBoreholeMonitoring(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordBoreholeMonitoring(data);
  }

  @Get('reservoir-monitoring')
  async getReservoirMonitoring(@Tenant() tenantId: string) {
    return this.service.getReservoirMonitoring(tenantId);
  }

  @Post('reservoir-monitoring')
  async recordReservoirMonitoring(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordReservoirMonitoring(data);
  }

  @Get('irrigation')
  async getIrrigation(@Tenant() tenantId: string) {
    return this.service.getIrrigation(tenantId);
  }

  @Post('irrigation')
  async recordIrrigation(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordIrrigation(data);
  }

  @Get('allocations')
  async getWaterAllocations(@Tenant() tenantId: string) {
    return this.service.getWaterAllocations(tenantId);
  }

  @Post('allocations')
  async allocateWater(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.allocateWater(data);
  }

  @Get('risk-analyses')
  async getWaterRiskAnalyses(@Tenant() tenantId: string) {
    return this.service.getWaterRiskAnalyses(tenantId);
  }

  @Post('risk-analyses')
  async analyzeWaterRisk(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.analyzeWaterRisk(data);
  }

  @Get('shortage-predictions')
  async getWaterShortagePredictions(@Tenant() tenantId: string) {
    return this.service.getWaterShortagePredictions(tenantId);
  }

  @Post('shortage-predictions')
  async predictWaterShortage(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.predictWaterShortage(data);
  }

  @Get('demand-forecasts')
  async getWaterDemandForecasts(@Tenant() tenantId: string) {
    return this.service.getWaterDemandForecasts(tenantId);
  }

  @Post('demand-forecasts')
  async forecastWaterDemand(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.forecastWaterDemand(data);
  }
}
