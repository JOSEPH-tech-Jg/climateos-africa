import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ClimateCommunityController } from './climatecommunity.controller';
import { ClimateCommunityService } from './climatecommunity.service';

@Module({
  controllers: [ClimateCommunityController],
  providers: [ClimateCommunityService, PrismaService],
  exports: [ClimateCommunityService],
})
export class ClimateCommunityModule {}
