import { Module } from '@nestjs/common';
import { ClimateInsuranceController } from './climateinsurance.controller';
import { ClimateInsuranceService } from './climateinsurance.service';

@Module({
  controllers: [ClimateInsuranceController],
  providers: [ClimateInsuranceService],
  exports: [ClimateInsuranceService],
})
export class ClimateInsuranceModule {}
