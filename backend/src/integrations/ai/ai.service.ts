import { Injectable, Logger } from "@nestjs/common";
import { WeatherService } from "../weather/weather.service";

export interface AdviceRequest {
  county?: string;
  crop?: string;
  question?: string;
  lang?: "en" | "sw";
}

export interface AdviceResult {
  source: "openai" | "rules";
  answer: string;
  language: "en" | "sw";
  generatedAt: string;
  confidence: number;
  sources: string[];
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  constructor(private readonly weather: WeatherService) {}

  async advise(input: AdviceRequest): Promise<AdviceResult> {
    const lang = input.lang === "sw" ? "sw" : "en";
    const county = input.county ?? "Nairobi";
    const crop = input.crop ?? "maize";
    const weather = await this.weather.getForecast(county);

    if (process.env.OPENAI_API_KEY) {
      try {
        const answer = await this.openai(input, weather);
        if (answer) {
          return {
            source: "openai",
            answer,
            language: lang,
            generatedAt: new Date().toISOString(),
            confidence: 0.82,
            sources: [`weather:${weather.source}`, "climateos-knowledge"],
          };
        }
      } catch (error) {
        this.logger.warn(`AI provider failed, using rules: ${(error as Error).message}`);
      }
    }

    const rule = weather.advisory[lang];
    const intro =
      lang === "sw"
        ? `Kwa ${crop} huko ${county}: `
        : `For ${crop} in ${county}: `;
    const questionNote =
      input.question && lang === "en"
        ? ` On your question "${input.question.slice(0, 120)}": keep monitoring the forecast and act before the next rain.`
        : "";
    return {
      source: "rules",
      answer: `${intro}${rule}${questionNote}`,
      language: lang,
      generatedAt: new Date().toISOString(),
      confidence: 0.64,
      sources: [`weather:${weather.source}`, "climateos-rules-v1"],
    };
  }

  private async openai(
    input: AdviceRequest,
    weather: Awaited<ReturnType<WeatherService["getForecast"]>>,
  ): Promise<string | null> {
    const lang = input.lang === "sw" ? "Kiswahili" : "English";
    const baseUrl = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 320,
        messages: [
          {
            role: "system",
            content:
              "You are ClimateAI, a careful agricultural extension officer for smallholder farmers in Africa. " +
              "Give short, practical, low-cost advice. Never invent prices, payouts, or guarantees. " +
              "State uncertainty plainly. Answer in the requested language.",
          },
          {
            role: "user",
            content: JSON.stringify({
              language: lang,
              county: input.county ?? weather.county,
              crop: input.crop ?? "maize",
              question: input.question ?? "What should I do this week?",
              weather: {
                source: weather.source,
                current: weather.current,
                daily: weather.daily.slice(0, 5),
              },
            }),
          },
        ],
      }),
    });
    if (!response.ok) throw new Error(`AI provider returned ${response.status}`);
    const data = (await response.json()) as any;
    return data.choices?.[0]?.message?.content?.trim() ?? null;
  }

  listModels() {
    return {
      models: [
        { name: "crop-recommendation", version: "1.0.0", type: "rules+llm", status: "available" },
        { name: "disease-detection", version: "0.1.0", type: "computer-vision", status: "not_loaded" },
        { name: "flood-prediction", version: "0.1.0", type: "regression", status: "not_loaded" },
        { name: "drought-prediction", version: "0.1.0", type: "regression", status: "not_loaded" },
        { name: "yield-forecast", version: "0.1.0", type: "regression", status: "not_loaded" },
        { name: "agricultural-credit-scoring", version: "1.0.0", type: "rules", status: "available" },
      ],
    };
  }
}
