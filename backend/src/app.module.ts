import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma/prisma.service';
import { ClimatePulseModule } from './modules/climatepulse/climatepulse.module';
import { ClimateShieldModule } from './modules/climateshield/climateshield.module';
import { ClimateFinanceModule } from './modules/climatefinance/climatefinance.module';
import { ClimateCarbonModule } from './modules/climatecarbon/climatecarbon.module';
import { ClimateMarketModule } from './modules/climatemarket/climatemarket.module';
import { ClimateLivestockModule } from './modules/climatelivestock/climatelivestock.module';
import { ClimateInsuranceModule } from './modules/climateinsurance/climateinsurance.module';
import { ClimateLogisticsModule } from './modules/climatelogistics/climatelogistics.module';
import { ClimateWaterModule } from './modules/climatewater/climatewater.module';
import { ClimateGovModule } from './modules/climategov/climategov.module';
import { ClimateCommunityModule } from './modules/climatecommunity/climatecommunity.module';
import { ClimateAIModule } from './modules/climateai/climateai.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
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
  ],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
