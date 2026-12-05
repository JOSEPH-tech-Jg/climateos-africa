import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateShieldController } from './climateshield.controller';
import { ClimateShieldService } from './climateshield.service';

@Module({
  controllers: [ClimateShieldController],
  providers: [ClimateShieldService, PrismaService],
  exports: [ClimateShieldService],
})
export class ClimateShieldModule {}
