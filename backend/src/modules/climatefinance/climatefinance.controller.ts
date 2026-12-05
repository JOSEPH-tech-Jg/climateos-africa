import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateFinanceService } from './climatefinance.service';

@Controller('climatefinance')
export class ClimateFinanceController {
  constructor(private readonly service: ClimateFinanceService) {}

  @Get('loans')
  async getLoans(@Query('tenantId') tenantId: string) {
    return this.service.getLoans(tenantId);
  }

  @Post('loans')
  async createLoan(@Body() data: any) {
    return this.service.createLoan(data);
  }

  @Get('policies')
  async getPolicies(@Query('tenantId') tenantId: string) {
    return this.service.getPolicies(tenantId);
  }

  @Post('policies')
  async createPolicy(@Body() data: any) {
    return this.service.createPolicy(data);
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
