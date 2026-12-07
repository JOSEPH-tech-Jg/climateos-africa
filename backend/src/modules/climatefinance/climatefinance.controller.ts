import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Tenant } from "../../common/decorators/tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";
import { FINANCE_READ_ROLES, ROLE } from "../../common/roles";
import { ClimateFinanceService } from "./climatefinance.service";

@Controller("climatefinance")
@Roles(...FINANCE_READ_ROLES)
export class ClimateFinanceController {
  constructor(private readonly service: ClimateFinanceService) {}

  @Get("summary")
  async summary(@Tenant() tenantId: string) {
    return this.service.getFinanceSummary(tenantId);
  }

  @Get("loans")
  async getLoans(@Tenant() tenantId: string) {
    return this.service.getLoans(tenantId);
  }

  @Post("loans")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.LENDER)
  async createLoan(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createLoan(data);
  }

  @Get("policies")
  async getPolicies(@Tenant() tenantId: string) {
    return this.service.getPolicies(tenantId);
  }

  @Post("policies")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.LENDER, ROLE.INSURER)
  async createPolicy(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createPolicy(data);
  }

  @Get("claims")
  async getClaims(@Tenant() tenantId: string) {
    return this.service.getClaims(tenantId);
  }

  @Post("claims")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.INSURER)
  async createClaim(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createClaim(data);
  }

  @Get("wallets")
  async getWallets(@Tenant() tenantId: string) {
    return this.service.getWallets(tenantId);
  }

  @Post("wallets")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.LENDER)
  async createWallet(@Body(SanitizeRecordPipe) data: Record<string, unknown>) {
    return this.service.createWallet(data);
  }

  @Get("transactions")
  async getTransactions(@Tenant() tenantId: string) {
    return this.service.getTransactions(tenantId);
  }

  @Post("transactions")
  @Roles(ROLE.FARMER, ROLE.ADMIN, ROLE.LENDER, ROLE.AGRIBUSINESS)
  async createTransaction(
    @Tenant() tenantId: string,
    @Body(SanitizeRecordPipe) data: Record<string, unknown>,
  ) {
    return this.service.createTransaction(tenantId, data);
  }

  @Get("credit-score")
  async creditScore(
    @Tenant() tenantId: string,
    @CurrentUser() user: AuthUser,
    @Query("farmerId") farmerId?: string,
  ) {
    return this.service.getCreditScore(tenantId, user, farmerId);
  }
}
