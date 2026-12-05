import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClimateLivestockService {
  constructor(private prisma: PrismaService) {}

  async getAnimals(tenantId: string) {
    return this.prisma.livestockAnimal.findMany({ where: { tenantId }, take: 50 });
  }

  async createAnimal(data: any) {
    return this.prisma.livestockAnimal.create({ data });
  }

  async getHerds(tenantId: string) {
    return this.prisma.herd.findMany({ where: { tenantId }, take: 50 });
  }

  async createHerd(data: any) {
    return this.prisma.herd.create({ data });
  }
}
