import { Module } from '@nestjs/common';
import { ClimateCarbonController } from './climatecarbon.controller';
import { ClimateCarbonService } from './climatecarbon.service';

@Module({
  controllers: [ClimateCarbonController],
  providers: [ClimateCarbonService],
  exports: [ClimateCarbonService],
})
export class ClimateCarbonModule {}
