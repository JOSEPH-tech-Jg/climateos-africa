import { Module } from '@nestjs/common';
import { ClimateMarketController } from './climatemarket.controller';
import { ClimateMarketService } from './climatemarket.service';

@Module({
  controllers: [ClimateMarketController],
  providers: [ClimateMarketService],
  exports: [ClimateMarketService],
})
export class ClimateMarketModule {}
