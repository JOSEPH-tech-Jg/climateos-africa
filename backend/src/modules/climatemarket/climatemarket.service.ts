import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateMarketService {
  constructor(private prisma: PrismaService) {}

  async getListings(tenantId: string) {
    return this.prisma.marketListing.findMany({ where: { tenantId }, take: 50 });
  }

  async createListing(data: any) {
    return this.prisma.marketListing.create({ data });
  }

  async getOrders(tenantId: string) {
    return this.prisma.marketOrder.findMany({ where: { tenantId }, take: 50 });
  }

  async createOrder(data: any) {
    return this.prisma.marketOrder.create({ data });
  }
}
