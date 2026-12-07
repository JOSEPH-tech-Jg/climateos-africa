import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { SanitizeRecordPipe } from "../../common/pipes/sanitize-record.pipe";
import { Roles } from "../../common/decorators/roles.decorator";
import { CLIMATE_READ_ROLES } from "../../common/roles";
import { ClimateAIService } from "./climateai.service";

@Controller("climateai")
@Roles(...CLIMATE_READ_ROLES)
export class ClimateAIController {
  constructor(private readonly service: ClimateAIService) {}

  @Get("models")
  async listModels() {
    return this.service.listModels();
  }

  @Post("predict/:modelName")
  async predict(
    @Param("modelName") modelName: string,
    @Body(SanitizeRecordPipe) body: Record<string, unknown>,
  ) {
    const inputs =
      body.inputs && typeof body.inputs === "object"
        ? (body.inputs as Record<string, unknown>)
        : body;
    return this.service.predict(modelName, inputs);
  }

  @Get("predict/:modelName")
  async predictGet(@Param("modelName") modelName: string) {
    return this.service.predict(modelName, {});
  }
}
