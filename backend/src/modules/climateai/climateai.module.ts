import { Module } from '@nestjs/common';
import { ClimateAIController } from './climateai.controller';
import { ClimateAIService } from './climateai.service';

@Module({
  controllers: [ClimateAIController],
  providers: [ClimateAIService],
})
export class ClimateAIModule {}
