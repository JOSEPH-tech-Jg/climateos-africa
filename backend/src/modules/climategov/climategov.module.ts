import { Module } from '@nestjs/common';
import { VisionModule } from '../vision/vision.module';
import { ClimateGovController } from './climategov.controller';
import { ClimateGovService } from './climategov.service';

@Module({
  imports: [VisionModule],
  controllers: [ClimateGovController],
  providers: [ClimateGovService],
  exports: [ClimateGovService],
})
export class ClimateGovModule {}
