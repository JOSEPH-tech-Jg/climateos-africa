import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateGovController } from './climategov.controller';
import { ClimateGovService } from './climategov.service';

@Module({
  controllers: [ClimateGovController],
  providers: [ClimateGovService, PrismaService],
  exports: [ClimateGovService],
})
export class ClimateGovModule {}
