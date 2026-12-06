import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { ClimateInsuranceService } from './climateinsurance.service';

@Controller('climateinsurance')
export class ClimateInsuranceController {
  constructor(private readonly service: ClimateInsuranceService) {}

  @Get('crop-policies')
  async getCropPolicies(@Tenant() tenantId: string) {
    return this.service.getCropPolicies(tenantId);
  }

  @Post('crop-policies')
  async createCropPolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCropPolicy(data);
  }

  @Get('livestock-policies')
  async getLivestockPolicies(@Tenant() tenantId: string) {
    return this.service.getLivestockPolicies(tenantId);
  }

  @Post('livestock-policies')
  async createLivestockPolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createLivestockPolicy(data);
  }

  @Get('property-policies')
  async getPropertyPolicies(@Tenant() tenantId: string) {
    return this.service.getPropertyPolicies(tenantId);
  }

  @Post('property-policies')
  async createPropertyPolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createPropertyPolicy(data);
  }

  @Get('claims')
  async getClaims(@Tenant() tenantId: string) {
    return this.service.getClaims(tenantId);
  }

  @Post('claims')
  async createClaim(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createClaim(data);
  }
}
