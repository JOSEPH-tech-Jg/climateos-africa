import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimatePulseService {
  constructor(private prisma: PrismaService) {}

  async getObservations(tenantId: string) {
    return this.prisma.observations.findMany({ where: { tenantId }, take: 100 });
  }

  async createObservation(data: any) {
    return this.prisma.observations.create({ data });
  }

  async getPredictions(tenantId: string) {
    return this.prisma.predictions.findMany({ where: { tenantId }, take: 50 });
  }

  async createPrediction(data: any) {
    return this.prisma.predictions.create({ data });
  }

  async getAlerts(tenantId: string) {
    return this.prisma.alerts.findMany({ where: { tenantId }, take: 50 });
  }

  async createAlert(data: any) {
    return this.prisma.alerts.create({ data });
  }
}
