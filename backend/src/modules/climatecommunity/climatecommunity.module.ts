import { Module } from '@nestjs/common';
import { ClimateCommunityController } from './climatecommunity.controller';
import { ClimateCommunityService } from './climatecommunity.service';

@Module({
  controllers: [ClimateCommunityController],
  providers: [ClimateCommunityService],
  exports: [ClimateCommunityService],
})
export class ClimateCommunityModule {}
