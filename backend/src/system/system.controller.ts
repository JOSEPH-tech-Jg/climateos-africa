import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Post,
  Query,
  Req,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import type { Request } from "express";
import { Public } from "../common/decorators/public.decorator";
import { Roles } from "../common/decorators/roles.decorator";
import { Tenant } from "../common/decorators/tenant.decorator";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import type { AuthUser } from "../common/interfaces/auth-user.interface";
import { SystemService } from "./system.service";
import {
  AnalyticsEventDto,
  ConsentDto,
  ContactDto,
  DemoRequestDto,
  ProvisionUserDto,
} from "./dto/system.dto";

@ApiTags("System")
@Controller("system")
export class SystemController {
  constructor(private readonly system: SystemService) {}

  @Public()
  @Throttle({ default: { limit: 5, ttl: 300_000 } })
  @Post("contact")
  async contact(@Body() dto: ContactDto) {
    await this.system.createContact(dto);
    return { message: "Thank you. Our team will reply within one working day." };
  }

  @Public()
  @Throttle({ default: { limit: 5, ttl: 300_000 } })
  @Post("demo-requests")
  async demoRequest(@Body() dto: DemoRequestDto) {
    await this.system.createDemoRequest(dto);
    return { message: "Request received. We will contact you within 24 hours." };
  }

  @Public()
  @Throttle({ default: { limit: 120, ttl: 60_000 } })
  @HttpCode(202)
  @Post("analytics/events")
  async event(
    @Body() dto: AnalyticsEventDto,
    @Req() req: Request,
  ) {
    const user = (req as any).user as AuthUser | undefined;
    await this.system.recordEvent(dto.name, dto.properties, dto.sessionId, {
      tenantId: user?.tenantId,
      userId: user?.id,
    });
    return { accepted: true };
  }

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @Get("capabilities")
  capabilities() {
    return this.system.capabilities();
  }

  @Post("consent")
  consent(@Body() dto: ConsentDto, @Req() req: Request, @CurrentUser() user: AuthUser) {
    return this.system.recordConsent(dto, {
      tenantId: user.tenantId,
      userId: user.id,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });
  }

  @Get("summary")
  @Roles("admin", "government", "analyst", "lender", "insurer")
  summary(@Tenant() tenantId: string) {
    return this.system.summary(tenantId);
  }

  @Get("audit-logs")
  @Roles("admin")
  auditLogs(@Tenant() tenantId: string) {
    return this.system.auditLogs(tenantId);
  }

  /** Pilot account list, scoped to the operator's tenant. */
  @Get("users")
  @Roles("admin")
  users(@Tenant() tenantId: string) {
    return this.system.listUsers(tenantId);
  }

  /**
   * Operator onboarding for pilots without SMS delivery. The temporary
   * password is returned once and must be changed at first sign-in.
   */
  @Post("users")
  @Roles("admin")
  provisionUser(
    @Tenant() tenantId: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: ProvisionUserDto,
  ) {
    return this.system.provisionUser(
      tenantId,
      user.organizationId ?? null,
      dto,
    );
  }

  @Get("export")
  @Roles("admin", "government", "analyst")
  @Header("Content-Type", "text/csv")
  async export(
    @Tenant() tenantId: string,
    @Query("entity") entity = "farmers",
  ) {
    return this.system.exportCsv(tenantId, entity);
  }
}
