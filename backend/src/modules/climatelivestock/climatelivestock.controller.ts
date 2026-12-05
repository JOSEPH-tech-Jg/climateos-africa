import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ClimateLivestockService } from './climatelivestock.service';

@Controller('climatelivestock')
export class ClimateLivestockController {
  constructor(private readonly service: ClimateLivestockService) {}

  @Get('animals')
  async getAnimals(@Query('tenantId') tenantId: string) {
    return this.service.getAnimals(tenantId);
  }

  @Post('animals')
  async createAnimal(@Body() data: any) {
    return this.service.createAnimal(data);
  }

  @Get('herds')
  async getHerds(@Query('tenantId') tenantId: string) {
    return this.service.getHerds(tenantId);
  }

  @Post('herds')
  async createHerd(@Body() data: any) {
    return this.service.createHerd(data);
  }
}
