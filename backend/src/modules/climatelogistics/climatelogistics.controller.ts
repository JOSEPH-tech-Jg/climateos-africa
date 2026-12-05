import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateLogisticsService } from './climatelogistics.service';

@Controller('climatelogistics')
export class ClimateLogisticsController {
  constructor(private readonly service: ClimateLogisticsService) {}

  @Get('truck-bookings')
  async getTruckBookings(@Query('tenantId') tenantId: string) {
    return this.service.getTruckBookings(tenantId);
  }

  @Post('truck-bookings')
  async createTruckBooking(@Body() data: any) {
    return this.service.createTruckBooking(data);
  }

  @Get('route-optimizations')
  async getRouteOptimizations(@Query('tenantId') tenantId: string) {
    return this.service.getRouteOptimizations(tenantId);
  }

  @Post('route-optimizations')
  async createRouteOptimization(@Body() data: any) {
    return this.service.createRouteOptimization(data);
  }

  @Get('fleet-tracking')
  async getFleetTracking(@Query('tenantId') tenantId: string) {
    return this.service.getFleetTracking(tenantId);
  }

  @Post('fleet-tracking')
  async trackFleet(@Body() data: any) {
    return this.service.trackFleet(data);
  }

  @Get('warehouse-bookings')
  async getWarehouseBookings(@Query('tenantId') tenantId: string) {
    return this.service.getWarehouseBookings(tenantId);
  }

  @Post('warehouse-bookings')
  async createWarehouseBooking(@Body() data: any) {
    return this.service.createWarehouseBooking(data);
  }

  @Get('inventory')
  async getInventory(@Query('tenantId') tenantId: string) {
    return this.service.getInventory(tenantId);
  }

  @Post('inventory')
  async recordInventory(@Body() data: any) {
    return this.service.recordInventory(data);
  }

  @Get('cold-storage-bookings')
  async getColdStorageBookings(@Query('tenantId') tenantId: string) {
    return this.service.getColdStorageBookings(tenantId);
  }

  @Post('cold-storage-bookings')
  async createColdStorageBooking(@Body() data: any) {
    return this.service.createColdStorageBooking(data);
  }

  @Get('temperature-records')
  async getTemperatureRecords(@Query('tenantId') tenantId: string) {
    return this.service.getTemperatureRecords(tenantId);
  }

  @Post('temperature-records')
  async recordTemperature(@Body() data: any) {
    return this.service.recordTemperature(data);
  }

  @Get('delivery-schedules')
  async getDeliverySchedules(@Query('tenantId') tenantId: string) {
    return this.service.getDeliverySchedules(tenantId);
  }

  @Post('delivery-schedules')
  async createDeliverySchedule(@Body() data: any) {
    return this.service.createDeliverySchedule(data);
  }

  @Get('delivery-tracking')
  async getDeliveryTracking(@Query('tenantId') tenantId: string) {
    return this.service.getDeliveryTracking(tenantId);
  }

  @Post('delivery-tracking')
  async trackDelivery(@Body() data: any) {
    return this.service.trackDelivery(data);
  }
}
