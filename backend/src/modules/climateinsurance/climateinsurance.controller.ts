import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateInsuranceService } from './climateinsurance.service';

@Controller('climateinsurance')
export class ClimateInsuranceController {
  constructor(private readonly service: ClimateInsuranceService) {}

  @Get('crop-policies')
  async getCropPolicies(@Query('tenantId') tenantId: string) {
    return this.service.getCropPolicies(tenantId);
  }

  @Post('crop-policies')
  async createCropPolicy(@Body() data: any) {
    return this.service.createCropPolicy(data);
  }

  @Get('livestock-policies')
  async getLivestockPolicies(@Query('tenantId') tenantId: string) {
    return this.service.getLivestockPolicies(tenantId);
  }

  @Post('livestock-policies')
  async createLivestockPolicy(@Body() data: any) {
    return this.service.createLivestockPolicy(data);
  }

  @Get('property-policies')
  async getPropertyPolicies(@Query('tenantId') tenantId: string) {
    return this.service.getPropertyPolicies(tenantId);
  }

  @Post('property-policies')
  async createPropertyPolicy(@Body() data: any) {
    return this.service.createPropertyPolicy(data);
  }

  @Get('claims')
  async getClaims(@Query('tenantId') tenantId: string) {
    return this.service.getClaims(tenantId);
  }

  @Post('claims')
  async createClaim(@Body() data: any) {
    return this.service.createClaim(data);
  }
}
