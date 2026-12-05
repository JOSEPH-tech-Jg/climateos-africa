import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateLivestockController } from './climatelivestock.controller';
import { ClimateLivestockService } from './climatelivestock.service';

@Module({
  controllers: [ClimateLivestockController],
  providers: [ClimateLivestockService, PrismaService],
  exports: [ClimateLivestockService],
})
export class ClimateLivestockModule {}
