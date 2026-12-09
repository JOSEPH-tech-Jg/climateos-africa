import { Module } from '@nestjs/common';
import { VisionModule } from '../vision/vision.module';
import { ClimateInsuranceController } from './climateinsurance.controller';
import { ClimateInsuranceService } from './climateinsurance.service';

@Module({
  imports: [VisionModule],
  controllers: [ClimateInsuranceController],
  providers: [ClimateInsuranceService],
  exports: [ClimateInsuranceService],
})
export class ClimateInsuranceModule {}
