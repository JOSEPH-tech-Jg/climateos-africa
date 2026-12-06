import { Module } from '@nestjs/common';
import { ClimateShieldController } from './climateshield.controller';
import { ClimateShieldService } from './climateshield.service';

@Module({
  controllers: [ClimateShieldController],
  providers: [ClimateShieldService],
  exports: [ClimateShieldService],
})
export class ClimateShieldModule {}
