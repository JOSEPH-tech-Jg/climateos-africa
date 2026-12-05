import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateCarbonController } from './climatecarbon.controller';
import { ClimateCarbonService } from './climatecarbon.service';

@Module({
  controllers: [ClimateCarbonController],
  providers: [ClimateCarbonService, PrismaService],
  exports: [ClimateCarbonService],
})
export class ClimateCarbonModule {}
