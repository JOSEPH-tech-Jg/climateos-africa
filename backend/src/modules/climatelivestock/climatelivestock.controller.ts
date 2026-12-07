import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { SanitizeRecordPipe } from '../../common/pipes/sanitize-record.pipe';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { LIVESTOCK_ROLES } from '../../common/roles';
import { ClimateLivestockService } from './climatelivestock.service';

@Controller('climatelivestock')
@Roles(...LIVESTOCK_ROLES)
export class ClimateLivestockController {
  constructor(private readonly service: ClimateLivestockService) {}

  @Get('animals')
  async getAnimals(@Tenant() tenantId: string) {
    return this.service.getAnimals(tenantId);
  }

  @Post('animals')
  async createAnimal(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createAnimal(data);
  }

  @Get('herds')
  async getHerds(@Tenant() tenantId: string) {
    return this.service.getHerds(tenantId);
  }

  @Post('herds')
  async createHerd(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createHerd(data);
  }
}
