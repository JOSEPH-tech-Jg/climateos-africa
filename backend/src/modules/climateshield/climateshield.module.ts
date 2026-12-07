import { Module } from '@nestjs/common';
import { IntegrationsModule } from '../../integrations/integrations.module';
import { ClimateShieldController } from './climateshield.controller';
import { ClimateShieldService } from './climateshield.service';

@Module({
  imports: [IntegrationsModule],
  controllers: [ClimateShieldController],
  providers: [ClimateShieldService],
  exports: [ClimateShieldService],
})
export class ClimateShieldModule {}
