import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateFinanceService {
  constructor(private prisma: PrismaService) {}

  async getLoans(tenantId: string) {
    return this.prisma.loanApplication.findMany({ where: { tenantId }, take: 50 });
  }

  async createLoan(data: any) {
    return this.prisma.loanApplication.create({ data });
  }

  async getPolicies(tenantId: string) {
    return this.prisma.insurancePolicy.findMany({ where: { tenantId }, take: 50 });
  }

  async createPolicy(data: any) {
    return this.prisma.insurancePolicy.create({ data });
  }

  async getClaims(tenantId: string) {
    return this.prisma.insuranceClaim.findMany({ where: { tenantId }, take: 50 });
  }

  async createClaim(data: any) {
    return this.prisma.insuranceClaim.create({ data });
  }
}
