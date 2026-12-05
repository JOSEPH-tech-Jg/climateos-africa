import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateShieldService {
  constructor(private prisma: PrismaService) {}

  async getFarms(tenantId: string) {
    return this.prisma.farm.findMany({ where: { tenantId }, take: 50 });
  }

  async createFarm(data: any) {
    return this.prisma.farm.create({ data });
  }

  async getFields(tenantId: string) {
    return this.prisma.field.findMany({ where: { tenantId }, take: 50 });
  }

  async createField(data: any) {
    return this.prisma.field.create({ data });
  }

  async getAdvisories(tenantId: string) {
    return this.prisma.alerts.findMany({ where: { tenantId, alertType: 'advisory' }, take: 50 });
  }

  async createAdvisory(data: any) {
    return this.prisma.alerts.create({ data });
  }
}
