import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

export interface SmsMessage {
  to: string;
  message: string;
  tenantId?: string;
  userId?: string;
  channel?: "sms" | "email" | "push";
}

/**
 * SMS delivery with Africa's Talking. When credentials are absent the
 * message is persisted and logged so local development and tests still work.
 */
@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);

  constructor(private readonly prisma: PrismaService) {}

  private get configured(): boolean {
    return Boolean(
      process.env.AFRICASTALKING_USERNAME && process.env.AFRICASTALKING_API_KEY,
    );
  }

  async send(input: SmsMessage): Promise<{ provider: string; status: string }> {
    const notification = await this.prisma.notification.create({
      data: {
        tenantId: input.tenantId ?? "system",
        userId: input.userId ?? null,
        channel: input.channel ?? "sms",
        to: input.to,
        message: input.message,
        status: "queued",
        provider: this.configured ? "africastalking" : "console",
      },
    });

    if (!this.configured) {
      this.logger.log(`[sms:console] ${input.to}: ${input.message}`);
      await this.prisma.notification.update({
        where: { id: notification.id },
        data: { status: "sent", sentAt: new Date() },
      });
      return { provider: "console", status: "sent" };
    }

    try {
      const body = new URLSearchParams({
        username: process.env.AFRICASTALKING_USERNAME as string,
        to: input.to,
        message: input.message,
        from: process.env.AFRICASTALKING_SENDER_ID ?? "CLIMATEOS",
      });
      const response = await fetch(
        "https://api.africastalking.com/version1/messaging",
        {
          method: "POST",
          headers: {
            apiKey: process.env.AFRICASTALKING_API_KEY as string,
            "Content-Type": "application/x-www-form-urlencoded",
            Accept: "application/json",
          },
          body,
        },
      );
      if (!response.ok) throw new Error(`SMS provider returned ${response.status}`);
      await this.prisma.notification.update({
        where: { id: notification.id },
        data: { status: "sent", sentAt: new Date() },
      });
      return { provider: "africastalking", status: "sent" };
    } catch (error) {
      await this.prisma.notification.update({
        where: { id: notification.id },
        data: { status: "failed", error: (error as Error).message },
      });
      this.logger.error(`SMS delivery failed to ${input.to}`, error as Error);
      return { provider: "africastalking", status: "failed" };
    }
  }

  async sendOtp(phone: string, code: string, tenantId?: string, userId?: string) {
    return this.send({
      to: phone,
      tenantId,
      userId,
      message: `Your ClimateOS verification code is ${code}. It expires in 10 minutes. Never share this code.`,
    });
  }
}
