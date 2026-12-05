import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateLogisticsController } from './climatelogistics.controller';
import { ClimateLogisticsService } from './climatelogistics.service';

@Module({
  controllers: [ClimateLogisticsController],
  providers: [ClimateLogisticsService, PrismaService],
  exports: [ClimateLogisticsService],
})
export class ClimateLogisticsModule {}
