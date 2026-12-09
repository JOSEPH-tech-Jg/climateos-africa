import { Module } from "@nestjs/common";
import { IntegrationsModule } from "../../integrations/integrations.module";
import { VisionController } from "./vision.controller";
import { VisionService } from "./vision.service";

@Module({
  imports: [IntegrationsModule],
  controllers: [VisionController],
  providers: [VisionService],
  exports: [VisionService],
})
export class VisionModule {}
