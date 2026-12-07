import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { LOGISTICS_ROLES } from '../../common/roles';
import { ClimateLogisticsService } from './climatelogistics.service';

@Controller('climatelogistics')
@Roles(...LOGISTICS_ROLES)
export class ClimateLogisticsController {
  constructor(private readonly service: ClimateLogisticsService) {}

  @Get('truck-bookings')
  async getTruckBookings(@Tenant() tenantId: string) {
    return this.service.getTruckBookings(tenantId);
  }

  @Post('truck-bookings')
  async createTruckBooking(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createTruckBooking(data);
  }

  @Get('route-optimizations')
  async getRouteOptimizations(@Tenant() tenantId: string) {
    return this.service.getRouteOptimizations(tenantId);
  }

  @Post('route-optimizations')
  async createRouteOptimization(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createRouteOptimization(data);
  }

  @Get('fleet-tracking')
  async getFleetTracking(@Tenant() tenantId: string) {
    return this.service.getFleetTracking(tenantId);
  }

  @Post('fleet-tracking')
  async trackFleet(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.trackFleet(data);
  }

  @Get('warehouse-bookings')
  async getWarehouseBookings(@Tenant() tenantId: string) {
    return this.service.getWarehouseBookings(tenantId);
  }

  @Post('warehouse-bookings')
  async createWarehouseBooking(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createWarehouseBooking(data);
  }

  @Get('inventory')
  async getInventory(@Tenant() tenantId: string) {
    return this.service.getInventory(tenantId);
  }

  @Post('inventory')
  async recordInventory(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordInventory(data);
  }

  @Get('cold-storage-bookings')
  async getColdStorageBookings(@Tenant() tenantId: string) {
    return this.service.getColdStorageBookings(tenantId);
  }

  @Post('cold-storage-bookings')
  async createColdStorageBooking(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createColdStorageBooking(data);
  }

  @Get('temperature-records')
  async getTemperatureRecords(@Tenant() tenantId: string) {
    return this.service.getTemperatureRecords(tenantId);
  }

  @Post('temperature-records')
  async recordTemperature(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordTemperature(data);
  }

  @Get('delivery-schedules')
  async getDeliverySchedules(@Tenant() tenantId: string) {
    return this.service.getDeliverySchedules(tenantId);
  }

  @Post('delivery-schedules')
  async createDeliverySchedule(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createDeliverySchedule(data);
  }

  @Get('delivery-tracking')
  async getDeliveryTracking(@Tenant() tenantId: string) {
    return this.service.getDeliveryTracking(tenantId);
  }

  @Post('delivery-tracking')
  async trackDelivery(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.trackDelivery(data);
  }
}
