import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateCarbonService {
  constructor(private prisma: PrismaService) {}

  async getProjects(tenantId: string) {
    return this.prisma.carbonProject.findMany({ where: { tenantId }, take: 50 });
  }

  async createProject(data: any) {
    return this.prisma.carbonProject.create({ data });
  }

  async getMeasurements(tenantId: string, projectId?: string) {
    return this.prisma.carbonMeasurement.findMany({
      where: { tenantId, projectId },
      orderBy: { measuredAt: 'desc' },
      take: 50,
    });
  }

  async recordMeasurement(data: any) {
    return this.prisma.carbonMeasurement.create({ data });
  }
}
