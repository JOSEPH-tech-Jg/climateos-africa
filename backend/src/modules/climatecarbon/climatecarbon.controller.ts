import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { ClimateCarbonService } from './climatecarbon.service';

@Controller('climatecarbon')
export class ClimateCarbonController {
  constructor(private readonly service: ClimateCarbonService) {}

  @Get('projects')
  async getProjects(@Tenant() tenantId: string) {
    return this.service.getProjects(tenantId);
  }

  @Post('projects')
  async createProject(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createProject(data);
  }

  @Get('measurements')
  async getMeasurements(@Tenant() tenantId: string, @Query('projectId') projectId?: string) {
    return this.service.getMeasurements(tenantId, projectId);
  }

  @Post('measurements')
  async recordMeasurement(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordMeasurement(data);
  }
}
