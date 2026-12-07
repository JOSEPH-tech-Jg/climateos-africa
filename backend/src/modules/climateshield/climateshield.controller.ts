import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Tenant } from "../../common/decorators/tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";
import {
  CLIMATE_READ_ROLES,
  FARM_READ_ROLES,
  FARM_WRITE_ROLES,
  ROLE,
} from "../../common/roles";
import { ClimateShieldService } from "./climateshield.service";

@Controller("climateshield")
export class ClimateShieldController {
  constructor(private readonly service: ClimateShieldService) {}

  @Get("profile")
  @Roles(...FARM_READ_ROLES)
  async getProfile(@Tenant() tenantId: string, @CurrentUser() user: AuthUser) {
    return this.service.getProfile(tenantId, user);
  }

  @Get("crop-advice")
  @Roles(...CLIMATE_READ_ROLES)
  async cropAdvice(
    @Tenant() tenantId: string,
    @Query("county") county?: string,
    @Query("crop") crop?: string,
    @Query("season") season?: string,
    @Query("lang") lang?: string,
  ) {
    return this.service.getCropAdvice(tenantId, {
      county,
      crop,
      season,
      language: lang === "sw" ? "sw" : "en",
    });
  }

  @Get("farms")
  @Roles(...FARM_READ_ROLES)
  async getFarms(@Tenant() tenantId: string) {
    return this.service.getFarms(tenantId);
  }

  @Get("farmers")
  @Roles(...FARM_READ_ROLES)
  async getFarmers(@Tenant() tenantId: string) {
    return this.service.getFarmers(tenantId);
  }

  @Post("farms")
  @Roles(...FARM_WRITE_ROLES)
  async createFarm(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createFarm(data);
  }

  @Get("fields")
  @Roles(...FARM_READ_ROLES)
  async getFields(@Tenant() tenantId: string) {
    return this.service.getFields(tenantId);
  }

  @Post("fields")
  @Roles(...FARM_WRITE_ROLES)
  async createField(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createField(data);
  }

  @Get("advisories")
  @Roles(...CLIMATE_READ_ROLES)
  async getAdvisories(@Tenant() tenantId: string) {
    return this.service.getAdvisories(tenantId);
  }

  @Post("advisories")
  @Roles(ROLE.ADMIN, ROLE.ANALYST, ROLE.GOVERNMENT, ROLE.NGO)
  async createAdvisory(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createAdvisory(data);
  }
}
