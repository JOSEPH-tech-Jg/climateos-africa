import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateFinanceController } from './climatefinance.controller';
import { ClimateFinanceService } from './climatefinance.service';

@Module({
  controllers: [ClimateFinanceController],
  providers: [ClimateFinanceService, PrismaService],
  exports: [ClimateFinanceService],
})
export class ClimateFinanceModule {}
