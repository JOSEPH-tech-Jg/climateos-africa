import { Module } from '@nestjs/common';
import { ClimateLivestockController } from './climatelivestock.controller';
import { ClimateLivestockService } from './climatelivestock.service';

@Module({
  controllers: [ClimateLivestockController],
  providers: [ClimateLivestockService],
  exports: [ClimateLivestockService],
})
export class ClimateLivestockModule {}
