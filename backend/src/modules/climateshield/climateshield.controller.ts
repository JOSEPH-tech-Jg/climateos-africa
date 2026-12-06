import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { ClimateShieldService } from './climateshield.service';

@Controller('climateshield')
export class ClimateShieldController {
  constructor(private readonly service: ClimateShieldService) {}

  @Get('farms')
  async getFarms(@Tenant() tenantId: string) {
    return this.service.getFarms(tenantId);
  }

  @Post('farms')
  async createFarm(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createFarm(data);
  }

  @Get('fields')
  async getFields(@Tenant() tenantId: string) {
    return this.service.getFields(tenantId);
  }

  @Post('fields')
  async createField(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createField(data);
  }

  @Get('advisories')
  async getAdvisories(@Tenant() tenantId: string) {
    return this.service.getAdvisories(tenantId);
  }

  @Post('advisories')
  async createAdvisory(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createAdvisory(data);
  }
}
