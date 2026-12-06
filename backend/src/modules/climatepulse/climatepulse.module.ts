import { Module } from '@nestjs/common';
import { ClimatePulseController } from './climatepulse.controller';
import { ClimatePulseService } from './climatepulse.service';

@Module({
  controllers: [ClimatePulseController],
  providers: [ClimatePulseService],
  exports: [ClimatePulseService],
})
export class ClimatePulseModule {}
