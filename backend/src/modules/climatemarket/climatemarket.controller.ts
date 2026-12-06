import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { ClimateMarketService } from './climatemarket.service';

@Controller('climatemarket')
export class ClimateMarketController {
  constructor(private readonly service: ClimateMarketService) {}

  @Get('listings')
  async getListings(@Tenant() tenantId: string) {
    return this.service.getListings(tenantId);
  }

  @Post('listings')
  async createListing(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createListing(data);
  }

  @Get('orders')
  async getOrders(@Tenant() tenantId: string) {
    return this.service.getOrders(tenantId);
  }

  @Post('orders')
  async createOrder(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createOrder(data);
  }
}
