import { Module } from "@nestjs/common";
import { IntegrationsController } from "./integrations.controller";
import { WeatherService } from "./weather/weather.service";
import { AiService } from "./ai/ai.service";
import { SmsService } from "./sms/sms.service";
import { MpesaService } from "./payments/mpesa.service";
import { NotificationsService } from "./notifications/notifications.service";

@Module({
  controllers: [IntegrationsController],
  providers: [
    WeatherService,
    AiService,
    SmsService,
    MpesaService,
    NotificationsService,
  ],
  exports: [WeatherService, AiService, SmsService, MpesaService, NotificationsService],
})
export class IntegrationsModule {}
