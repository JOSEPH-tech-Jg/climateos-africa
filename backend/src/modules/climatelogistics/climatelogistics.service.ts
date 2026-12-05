import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateLogisticsService {
  constructor(private prisma: PrismaService) {}

  async getTruckBookings(tenantId: string) {
    return this.prisma.truckBooking.findMany({ where: { tenantId }, take: 50 });
  }

  async createTruckBooking(data: any) {
    return this.prisma.truckBooking.create({ data });
  }

  async getRouteOptimizations(tenantId: string) {
    return this.prisma.routeOptimization.findMany({ where: { tenantId }, take: 50 });
  }

  async createRouteOptimization(data: any) {
    return this.prisma.routeOptimization.create({ data });
  }

  async getFleetTracking(tenantId: string) {
    return this.prisma.fleetTracking.findMany({ where: { tenantId }, take: 50 });
  }

  async trackFleet(data: any) {
    return this.prisma.fleetTracking.create({ data });
  }

  async getWarehouseBookings(tenantId: string) {
    return this.prisma.warehouseBooking.findMany({ where: { tenantId }, take: 50 });
  }

  async createWarehouseBooking(data: any) {
    return this.prisma.warehouseBooking.create({ data });
  }

  async getInventory(tenantId: string) {
    return this.prisma.inventory.findMany({ where: { tenantId }, take: 50 });
  }

  async recordInventory(data: any) {
    return this.prisma.inventory.create({ data });
  }

  async getColdStorageBookings(tenantId: string) {
    return this.prisma.coldStorageBooking.findMany({ where: { tenantId }, take: 50 });
  }

  async createColdStorageBooking(data: any) {
    return this.prisma.coldStorageBooking.create({ data });
  }

  async getTemperatureRecords(tenantId: string) {
    return this.prisma.temperatureRecord.findMany({ where: { tenantId }, take: 50 });
  }

  async recordTemperature(data: any) {
    return this.prisma.temperatureRecord.create({ data });
  }

  async getDeliverySchedules(tenantId: string) {
    return this.prisma.deliverySchedule.findMany({ where: { tenantId }, take: 50 });
  }

  async createDeliverySchedule(data: any) {
    return this.prisma.deliverySchedule.create({ data });
  }

  async getDeliveryTracking(tenantId: string) {
    return this.prisma.deliveryTracking.findMany({ where: { tenantId }, take: 50 });
  }

  async trackDelivery(data: any) {
    return this.prisma.deliveryTracking.create({ data });
  }
}
