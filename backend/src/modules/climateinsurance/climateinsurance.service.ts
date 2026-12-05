import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateInsuranceService {
  constructor(private prisma: PrismaService) {}

  async getCropPolicies(tenantId: string) {
    return this.prisma.cropInsurancePolicy.findMany({ where: { tenantId }, take: 50 });
  }

  async createCropPolicy(data: any) {
    return this.prisma.cropInsurancePolicy.create({ data });
  }

  async getLivestockPolicies(tenantId: string) {
    return this.prisma.livestockInsurancePolicy.findMany({ where: { tenantId }, take: 50 });
  }

  async createLivestockPolicy(data: any) {
    return this.prisma.livestockInsurancePolicy.create({ data });
  }

  async getPropertyPolicies(tenantId: string) {
    return this.prisma.propertyInsurancePolicy.findMany({ where: { tenantId }, take: 50 });
  }

  async createPropertyPolicy(data: any) {
    return this.prisma.propertyInsurancePolicy.create({ data });
  }

  async getClaims(tenantId: string) {
    return this.prisma.insuranceClaim.findMany({ where: { tenantId }, take: 50 });
  }

  async createClaim(data: any) {
    return this.prisma.insuranceClaim.create({ data });
  }
}
