import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimatePulseController } from './climatepulse.controller';
import { ClimatePulseService } from './climatepulse.service';

@Module({
  controllers: [ClimatePulseController],
  providers: [ClimatePulseService, PrismaService],
  exports: [ClimatePulseService],
})
export class ClimatePulseModule {}
