import { Module } from '@nestjs/common';
import { ClimateLogisticsController } from './climatelogistics.controller';
import { ClimateLogisticsService } from './climatelogistics.service';

@Module({
  controllers: [ClimateLogisticsController],
  providers: [ClimateLogisticsService],
  exports: [ClimateLogisticsService],
})
export class ClimateLogisticsModule {}
