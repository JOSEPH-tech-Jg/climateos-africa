import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateWaterController } from './climatewater.controller';
import { ClimateWaterService } from './climatewater.service';

@Module({
  controllers: [ClimateWaterController],
  providers: [ClimateWaterService, PrismaService],
  exports: [ClimateWaterService],
})
export class ClimateWaterModule {}
