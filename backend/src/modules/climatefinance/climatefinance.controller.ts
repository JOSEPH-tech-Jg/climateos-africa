import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { ClimateFinanceService } from './climatefinance.service';

@Controller('climatefinance')
export class ClimateFinanceController {
  constructor(private readonly service: ClimateFinanceService) {}

  @Get('loans')
  async getLoans(@Tenant() tenantId: string) {
    return this.service.getLoans(tenantId);
  }

  @Post('loans')
  async createLoan(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createLoan(data);
  }

  @Get('policies')
  async getPolicies(@Tenant() tenantId: string) {
    return this.service.getPolicies(tenantId);
  }

  @Post('policies')
  async createPolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createPolicy(data);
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
