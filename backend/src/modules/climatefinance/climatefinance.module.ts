import { Module } from '@nestjs/common';
import { ClimateFinanceController } from './climatefinance.controller';
import { ClimateFinanceService } from './climatefinance.service';

@Module({
  controllers: [ClimateFinanceController],
  providers: [ClimateFinanceService],
  exports: [ClimateFinanceService],
})
export class ClimateFinanceModule {}
