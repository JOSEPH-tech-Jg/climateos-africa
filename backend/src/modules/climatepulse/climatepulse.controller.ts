import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { ClimatePulseService } from './climatepulse.service';

@Controller('climatepulse')
export class ClimatePulseController {
  constructor(private readonly service: ClimatePulseService) {}

  @Get('observations')
  async getObservations(@Tenant() tenantId: string) {
    return this.service.getObservations(tenantId);
  }

  @Post('observations')
  async createObservation(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createObservation(data);
  }

  @Get('predictions')
  async getPredictions(@Tenant() tenantId: string) {
    return this.service.getPredictions(tenantId);
  }

  @Post('predictions')
  async createPrediction(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createPrediction(data);
  }

  @Get('alerts')
  async getAlerts(@Tenant() tenantId: string) {
    return this.service.getAlerts(tenantId);
  }

  @Post('alerts')
  async createAlert(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createAlert(data);
  }
}
