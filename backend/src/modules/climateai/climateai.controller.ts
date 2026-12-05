import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateAIService } from './climateai.service';

@Controller('climateai')
export class ClimateAIController {
  constructor(private readonly service: ClimateAIService) {}

  @Get('models')
  async listModels() {
    return this.service.listModels();
  }

  @Post('predict/:modelName')
  async predict(@Query('modelName') modelName: string, @Body() body: any) {
    return this.service.predict(modelName, body.inputs || {});
  }

  @Get('predict/:modelName')
  async predictGet(@Query('modelName') modelName: string, @Query('tenant_id') tenantId: string) {
    return this.service.predict(modelName, { tenant_id: tenantId });
  }
}
