import { Injectable } from "@nestjs/common";
import { AiService } from "../../integrations/ai/ai.service";

@Injectable()
export class ClimateAIService {
  constructor(private readonly ai: AiService) {}

  listModels() {
    return this.ai.listModels();
  }

  async predict(modelName: string, inputs: Record<string, unknown>) {
    const result = await this.ai.advise({
      county: (inputs.county as string) ?? "Nairobi",
      crop: (inputs.crop as string) ?? "maize",
      question:
        (inputs.question as string) ??
        `Run the ${modelName} model for this farm.`,
      lang: (inputs.lang as "en" | "sw") ?? "en",
    });
    return {
      model: modelName,
      version: "1.0.0",
      prediction: {
        label: result.answer,
        confidence: result.confidence,
      },
      drivers: result.sources,
      generated_at: result.generatedAt,
      source: result.source,
    };
  }
}
