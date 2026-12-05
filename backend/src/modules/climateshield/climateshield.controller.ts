import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateShieldService } from './climateshield.service';

@Controller('climateshield')
export class ClimateShieldController {
  constructor(private readonly service: ClimateShieldService) {}

  @Get('farms')
  async getFarms(@Query('tenantId') tenantId: string) {
    return this.service.getFarms(tenantId);
  }

  @Post('farms')
  async createFarm(@Body() data: any) {
    return this.service.createFarm(data);
  }

  @Get('fields')
  async getFields(@Query('tenantId') tenantId: string) {
    return this.service.getFields(tenantId);
  }

  @Post('fields')
  async createField(@Body() data: any) {
    return this.service.createField(data);
  }

  @Get('advisories')
  async getAdvisories(@Query('tenantId') tenantId: string) {
    return this.service.getAdvisories(tenantId);
  }

  @Post('advisories')
  async createAdvisory(@Body() data: any) {
    return this.service.createAdvisory(data);
  }
}
