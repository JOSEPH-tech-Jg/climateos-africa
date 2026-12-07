import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Tenant } from "../../common/decorators/tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";
import {
  CARBON_ASSURANCE_ROLES,
  CARBON_READ_ROLES,
  ROLE,
} from "../../common/roles";
import { ClimateCarbonService } from "./climatecarbon.service";

@Controller("climatecarbon")
@Roles(...CARBON_READ_ROLES)
export class ClimateCarbonController {
  constructor(private readonly service: ClimateCarbonService) {}

  @Get("projects")
  async getProjects(@Tenant() tenantId: string) {
    return this.service.getProjects(tenantId);
  }

  @Post("projects")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.NGO, ROLE.AGRIBUSINESS, ROLE.VERIFIER)
  async createProject(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createProject(data);
  }

  @Get("measurements")
  async getMeasurements(
    @Tenant() tenantId: string,
    @Query("projectId") projectId?: string,
  ) {
    return this.service.getMeasurements(tenantId, projectId);
  }

  @Post("measurements")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.NGO, ROLE.AGRIBUSINESS, ROLE.VERIFIER)
  async recordMeasurement(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.recordMeasurement(data);
  }

  @Post("measurements/:id/verify")
  @Roles(...CARBON_ASSURANCE_ROLES)
  async verifyMeasurement(
    @Tenant() tenantId: string,
    @Param("id") id: string,
    @CurrentUser() user: AuthUser,
    @Body(SanitizeRecordPipe) body: Record<string, unknown>,
  ) {
    return this.service.verifyMeasurement(tenantId, id, user, body);
  }

  @Get("trees")
  async getTrees(
    @Tenant() tenantId: string,
    @Query("projectId") projectId?: string,
  ) {
    return this.service.getTrees(tenantId, projectId);
  }

  @Post("trees")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.NGO, ROLE.AGRIBUSINESS)
  async createTree(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createTree(data);
  }

  @Get("credits")
  async getCredits(
    @Tenant() tenantId: string,
    @CurrentUser() user: AuthUser,
    @Query("status") status?: string,
  ) {
    return this.service.getCredits(tenantId, user.role, status);
  }

  @Post("credits")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.NGO, ROLE.AGRIBUSINESS, ROLE.VERIFIER)
  async createCredit(@Tenant() tenantId: string, @Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createCredit(tenantId, data);
  }

  @Post("credits/:id/register")
  @Roles(...CARBON_ASSURANCE_ROLES)
  async registerCredit(
    @Tenant() tenantId: string,
    @Param("id") id: string,
    @CurrentUser() user: AuthUser,
    @Body(SanitizeRecordPipe) body: Record<string, unknown>,
  ) {
    return this.service.registerCredit(tenantId, id, body, user);
  }

  @Post("credits/:id/retire")
  @Roles(...CARBON_ASSURANCE_ROLES)
  async retireCredit(@Tenant() tenantId: string, @Param("id") id: string) {
    return this.service.retireCredit(tenantId, id);
  }

  @Get("verification-summary")
  async verificationSummary(@Tenant() tenantId: string) {
    return this.service.getVerificationSummary(tenantId);
  }

  @Get("revenue")
  async revenue(@Tenant() tenantId: string) {
    return this.service.getRevenue(tenantId);
  }
}
