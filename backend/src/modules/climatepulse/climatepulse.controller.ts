import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Tenant } from "../../common/decorators/tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { CLIMATE_READ_ROLES, GOVERNMENT_ROLES, ROLE } from "../../common/roles";
import { ClimatePulseService } from "./climatepulse.service";

@Controller("climatepulse")
export class ClimatePulseController {
  constructor(private readonly service: ClimatePulseService) {}

  @Get("outlook")
  @Roles(...CLIMATE_READ_ROLES)
  async outlook(
    @Tenant() tenantId: string,
    @Query("county") county = "Nairobi",
    @Query("horizonDays") horizonDays = "7",
  ) {
    return this.service.getOutlook(tenantId, county, Number(horizonDays) || 7);
  }

  @Get("observations")
  @Roles(...CLIMATE_READ_ROLES)
  async getObservations(@Tenant() tenantId: string) {
    return this.service.getObservations(tenantId);
  }

  @Post("observations")
  @Roles(ROLE.ADMIN, ROLE.ANALYST, ROLE.GOVERNMENT)
  async createObservation(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createObservation(data);
  }

  @Get("predictions")
  @Roles(...CLIMATE_READ_ROLES)
  async getPredictions(@Tenant() tenantId: string) {
    return this.service.getPredictions(tenantId);
  }

  @Post("predictions")
  @Roles(ROLE.ADMIN, ROLE.ANALYST)
  async createPrediction(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createPrediction(data);
  }

  @Get("alerts")
  @Roles(...CLIMATE_READ_ROLES)
  async getAlerts(@Tenant() tenantId: string) {
    return this.service.getAlerts(tenantId);
  }

  @Post("alerts")
  @Roles(...GOVERNMENT_ROLES, ROLE.INSURER)
  async createAlert(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createAlert(data);
  }
}
