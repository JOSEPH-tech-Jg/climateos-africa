import { Module } from "@nestjs/common";
import { IntegrationsModule } from "../../integrations/integrations.module";
import { ClimateAIController } from "./climateai.controller";
import { ClimateAIService } from "./climateai.service";

@Module({
  imports: [IntegrationsModule],
  controllers: [ClimateAIController],
  providers: [ClimateAIService],
})
export class ClimateAIModule {}
