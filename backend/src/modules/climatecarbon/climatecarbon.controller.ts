import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateCarbonService } from './climatecarbon.service';

@Controller('climatecarbon')
export class ClimateCarbonController {
  constructor(private readonly service: ClimateCarbonService) {}

  @Get('projects')
  async getProjects(@Query('tenantId') tenantId: string) {
    return this.service.getProjects(tenantId);
  }

  @Post('projects')
  async createProject(@Body() data: any) {
    return this.service.createProject(data);
  }

  @Get('measurements')
  async getMeasurements(@Query('tenantId') tenantId: string, @Query('projectId') projectId?: string) {
    return this.service.getMeasurements(tenantId, projectId);
  }

  @Post('measurements')
  async recordMeasurement(@Body() data: any) {
    return this.service.recordMeasurement(data);
  }
}
