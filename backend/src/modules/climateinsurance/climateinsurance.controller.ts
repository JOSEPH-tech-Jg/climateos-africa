import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Tenant } from "../../common/decorators/tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";
import { FINANCE_READ_ROLES } from "../../common/roles";
import { ClimateInsuranceService } from "./climateinsurance.service";

@Controller("climateinsurance")
@Roles(...FINANCE_READ_ROLES)
export class ClimateInsuranceController {
  constructor(private readonly service: ClimateInsuranceService) {}

  @Get("drought-risk")
  async droughtRisk(
    @Tenant() tenantId: string,
    @CurrentUser() user: AuthUser,
    @Query("limit") limit = "25",
  ) {
    return this.service.getDroughtRisk(tenantId, user.role, Number(limit) || 25);
  }

  @Get("risk-summary")
  async riskSummary(@Tenant() tenantId: string) {
    return this.service.getRiskSummary(tenantId);
  }

  @Get("crop-policies")
  async getCropPolicies(@Tenant() tenantId: string) {
    return this.service.getCropPolicies(tenantId);
  }

  @Post("crop-policies")
  async createCropPolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCropPolicy(data);
  }

  @Get("livestock-policies")
  async getLivestockPolicies(@Tenant() tenantId: string) {
    return this.service.getLivestockPolicies(tenantId);
  }

  @Post("livestock-policies")
  async createLivestockPolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createLivestockPolicy(data);
  }

  @Get("property-policies")
  async getPropertyPolicies(@Tenant() tenantId: string) {
    return this.service.getPropertyPolicies(tenantId);
  }

  @Post("property-policies")
  async createPropertyPolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createPropertyPolicy(data);
  }

  @Get("claims")
  async getClaims(@Tenant() tenantId: string) {
    return this.service.getClaims(tenantId);
  }

  @Get("claims/:id/assessment")
  async assessClaim(@Tenant() tenantId: string, @Param("id") id: string) {
    return this.service.assessClaim(tenantId, id);
  }

  @Post("claims")
  async createClaim(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createClaim(data);
  }
}
