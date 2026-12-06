import { Module } from '@nestjs/common';
import { ClimateGovController } from './climategov.controller';
import { ClimateGovService } from './climategov.service';

@Module({
  controllers: [ClimateGovController],
  providers: [ClimateGovService],
  exports: [ClimateGovService],
})
export class ClimateGovModule {}
