import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateMarketService } from './climatemarket.service';

@Controller('climatemarket')
export class ClimateMarketController {
  constructor(private readonly service: ClimateMarketService) {}

  @Get('listings')
  async getListings(@Query('tenantId') tenantId: string) {
    return this.service.getListings(tenantId);
  }

  @Post('listings')
  async createListing(@Body() data: any) {
    return this.service.createListing(data);
  }

  @Get('orders')
  async getOrders(@Query('tenantId') tenantId: string) {
    return this.service.getOrders(tenantId);
  }

  @Post('orders')
  async createOrder(@Body() data: any) {
    return this.service.createOrder(data);
  }
}
