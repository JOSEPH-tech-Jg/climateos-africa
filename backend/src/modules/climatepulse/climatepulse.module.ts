import { Module } from '@nestjs/common';
import { IntegrationsModule } from '../../integrations/integrations.module';
import { ClimatePulseController } from './climatepulse.controller';
import { ClimatePulseService } from './climatepulse.service';

@Module({
  imports: [IntegrationsModule],
  controllers: [ClimatePulseController],
  providers: [ClimatePulseService],
  exports: [ClimatePulseService],
})
export class ClimatePulseModule {}
