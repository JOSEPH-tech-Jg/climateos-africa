import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Tenant } from "../../common/decorators/tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { MARKET_READ_ROLES, ROLE } from "../../common/roles";
import { ClimateMarketService } from "./climatemarket.service";

@Controller("climatemarket")
@Roles(...MARKET_READ_ROLES)
export class ClimateMarketController {
  constructor(private readonly service: ClimateMarketService) {}

  @Get("marketplace")
  async marketplace(@Tenant() tenantId: string) {
    return this.service.getMarketplace(tenantId);
  }

  @Get("pricing")
  async pricing(@Tenant() tenantId: string, @Query("commodity") commodity?: string) {
    return this.service.getPricing(tenantId, commodity);
  }

  @Get("buyers")
  async buyers(@Tenant() tenantId: string) {
    return this.service.getBuyers(tenantId);
  }

  @Get("contracts")
  async contracts(@Tenant() tenantId: string) {
    return this.service.getContracts(tenantId);
  }

  @Get("listings")
  async getListings(@Tenant() tenantId: string) {
    return this.service.getListings(tenantId);
  }

  @Post("listings")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.AGRIBUSINESS)
  async createListing(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createListing(data);
  }

  @Get("orders")
  async getOrders(@Tenant() tenantId: string) {
    return this.service.getOrders(tenantId);
  }

  @Post("orders")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.AGRIBUSINESS, ROLE.CARBON_BUYER)
  async createOrder(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createOrder(data);
  }
}
