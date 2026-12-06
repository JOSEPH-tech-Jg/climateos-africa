import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { Public } from "../common/decorators/public.decorator";
import { SanitizeRecordPipe } from "../common/pipes/sanitize-record.pipe";
import { Tenant } from "../common/decorators/tenant.decorator";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import type { AuthUser } from "../common/interfaces/auth-user.interface";
import { WeatherService } from "./weather/weather.service";
import { AiService } from "./ai/ai.service";
import { MpesaService } from "./payments/mpesa.service";

@Controller("integrations")
export class IntegrationsController {
  constructor(
    private readonly weather: WeatherService,
    private readonly ai: AiService,
    private readonly mpesa: MpesaService,
  ) {}

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @Get("weather")
  async forecast(@Query("county") county = "Nairobi") {
    return this.weather.getForecast(county);
  }

  @Post("ai/advise")
  async advise(
    @Body(SanitizeRecordPipe) body: Record<string, unknown>,
    @Tenant() tenantId: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.ai.advise({
      county: (body.county as string) ?? "Nairobi",
      crop: (body.crop as string) ?? "maize",
      question: body.question as string | undefined,
      lang: (body.lang as "en" | "sw") ?? (user.language as "en" | "sw") ?? "en",
    });
  }

  @Get("ai/models")
  models() {
    return this.ai.listModels();
  }

  @Post("payments/stk-push")
  async stkPush(@Body(SanitizeRecordPipe) body: Record<string, unknown>) {
    return this.mpesa.stkPush({
      phone: String(body.phone ?? ""),
      amount: Number(body.amount ?? 0),
      accountReference: body.accountReference as string | undefined,
      description: body.description as string | undefined,
    });
  }

  @Public()
  @Get("status")
  status() {
    return {
      weather: process.env.OPENWEATHER_API_KEY ? "openweather" : "open-meteo",
      sms: process.env.AFRICASTALKING_API_KEY ? "africastalking" : "console",
      ai: process.env.OPENAI_API_KEY ? "openai" : "rules",
      payments: this.mpesa.configured ? "mpesa" : "simulated",
      email: process.env.RESEND_API_KEY ? "resend" : "console",
    };
  }
}
