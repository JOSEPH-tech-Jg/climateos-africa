import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateInsuranceController } from './climateinsurance.controller';
import { ClimateInsuranceService } from './climateinsurance.service';

@Module({
  controllers: [ClimateInsuranceController],
  providers: [ClimateInsuranceService, PrismaService],
  exports: [ClimateInsuranceService],
})
export class ClimateInsuranceModule {}
