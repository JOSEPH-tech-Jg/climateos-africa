import { Module } from '@nestjs/common';
import { VisionModule } from '../vision/vision.module';
import { ClimateFinanceController } from './climatefinance.controller';
import { ClimateFinanceService } from './climatefinance.service';

@Module({
  imports: [VisionModule],
  controllers: [ClimateFinanceController],
  providers: [ClimateFinanceService],
  exports: [ClimateFinanceService],
})
export class ClimateFinanceModule {}
