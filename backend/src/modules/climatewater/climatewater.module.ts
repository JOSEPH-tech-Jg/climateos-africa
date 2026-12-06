import { Module } from '@nestjs/common';
import { ClimateWaterController } from './climatewater.controller';
import { ClimateWaterService } from './climatewater.service';

@Module({
  controllers: [ClimateWaterController],
  providers: [ClimateWaterService],
  exports: [ClimateWaterService],
})
export class ClimateWaterModule {}
