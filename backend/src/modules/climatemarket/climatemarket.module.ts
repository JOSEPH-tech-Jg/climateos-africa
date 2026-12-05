import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateMarketController } from './climatemarket.controller';
import { ClimateMarketService } from './climatemarket.service';

@Module({
  controllers: [ClimateMarketController],
  providers: [ClimateMarketService, PrismaService],
  exports: [ClimateMarketService],
})
export class ClimateMarketModule {}
