import { Module } from '@nestjs/common';
import { VisionModule } from '../vision/vision.module';
import { ClimateMarketController } from './climatemarket.controller';
import { ClimateMarketService } from './climatemarket.service';

@Module({
  imports: [VisionModule],
  controllers: [ClimateMarketController],
  providers: [ClimateMarketService],
  exports: [ClimateMarketService],
})
export class ClimateMarketModule {}
