import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { SmsService } from "../sms/sms.service";

@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly sms: SmsService,
  ) {}

  async dispatchAlert(alertId: string): Promise<{ sent: number; failed: number }> {
    const alert = await this.prisma.alerts.findUnique({ where: { id: alertId } });
    if (!alert) return { sent: 0, failed: 0 };

    const farmers = await this.prisma.farmer.findMany({
      where: {
        tenantId: alert.tenantId,
        ...(alert.farmerId ? { id: alert.farmerId } : { county: alert.county ?? undefined }),
      },
      take: 500,
    });

    let sent = 0;
    let failed = 0;
    for (const farmer of farmers) {
      const result = await this.sms.send({
        to: farmer.phone,
        tenantId: alert.tenantId,
        userId: farmer.userId,
        message: `[ClimateOS ${String(alert.severity).toUpperCase()}] ${alert.message}`,
      });
      if (result.status === "sent") sent += 1;
      else failed += 1;
    }
    return { sent, failed };
  }

  listForUser(tenantId: string, userId: string) {
    return this.prisma.notification.findMany({
      where: { tenantId, userId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }
}
