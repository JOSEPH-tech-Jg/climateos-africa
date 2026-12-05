import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimatePulseService } from './climatepulse.service';

@Controller('climatepulse')
export class ClimatePulseController {
  constructor(private readonly service: ClimatePulseService) {}

  @Get('observations')
  async getObservations(@Query('tenantId') tenantId: string) {
    return this.service.getObservations(tenantId);
  }

  @Post('observations')
  async createObservation(@Body() data: any) {
    return this.service.createObservation(data);
  }

  @Get('predictions')
  async getPredictions(@Query('tenantId') tenantId: string) {
    return this.service.getPredictions(tenantId);
  }

  @Post('predictions')
  async createPrediction(@Body() data: any) {
    return this.service.createPrediction(data);
  }

  @Get('alerts')
  async getAlerts(@Query('tenantId') tenantId: string) {
    return this.service.getAlerts(tenantId);
  }

  @Post('alerts')
  async createAlert(@Body() data: any) {
    return this.service.createAlert(data);
  }
}
