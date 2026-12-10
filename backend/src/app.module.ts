import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";

import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { HealthModule } from "./health/health.module";
import { IntegrationsModule } from "./integrations/integrations.module";
import { SystemModule } from "./system/system.module";

import { ClimatePulseModule } from "./modules/climatepulse/climatepulse.module";
import { ClimateShieldModule } from "./modules/climateshield/climateshield.module";
import { ClimateFinanceModule } from "./modules/climatefinance/climatefinance.module";
import { ClimateCarbonModule } from "./modules/climatecarbon/climatecarbon.module";
import { ClimateMarketModule } from "./modules/climatemarket/climatemarket.module";
import { ClimateLivestockModule } from "./modules/climatelivestock/climatelivestock.module";
import { ClimateInsuranceModule } from "./modules/climateinsurance/climateinsurance.module";
import { ClimateLogisticsModule } from "./modules/climatelogistics/climatelogistics.module";
import { ClimateWaterModule } from "./modules/climatewater/climatewater.module";
import { ClimateGovModule } from "./modules/climategov/climategov.module";
import { ClimateCommunityModule } from "./modules/climatecommunity/climatecommunity.module";
import { ClimateAIModule } from "./modules/climateai/climateai.module";
import { VisionModule } from "./modules/vision/vision.module";

import { validateEnv } from "./config/env.validation";
import { JwtAuthGuard } from "./common/guards/jwt-auth.guard";
import { PasswordChangeGuard } from "./common/guards/password-change.guard";
import { RolesGuard } from "./common/guards/roles.guard";
import { TenantContextInterceptor } from "./common/interceptors/tenant-context.interceptor";
import { AuditInterceptor } from "./common/interceptors/audit.interceptor";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [".env.local", ".env"],
      validate: validateEnv,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: Number(process.env.THROTTLE_TTL ?? 60) * 1000,
        limit: Number(process.env.THROTTLE_LIMIT ?? 120),
      },
    ]),
    PrismaModule,
    AuthModule,
    HealthModule,
    IntegrationsModule,
    SystemModule,
    ClimatePulseModule,
    ClimateShieldModule,
    ClimateFinanceModule,
    ClimateCarbonModule,
    ClimateMarketModule,
    ClimateLivestockModule,
    ClimateInsuranceModule,
    ClimateLogisticsModule,
    ClimateWaterModule,
    ClimateGovModule,
    ClimateCommunityModule,
    ClimateAIModule,
    VisionModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: PasswordChangeGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_INTERCEPTOR, useClass: TenantContextInterceptor },
    { provide: APP_INTERCEPTOR, useClass: AuditInterceptor },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
  ],
})
export class AppModule {}
