import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { ContactDto, DemoRequestDto } from "./dto/system.dto";

@Injectable()
export class SystemService {
  constructor(private readonly prisma: PrismaService) {}

  createContact(dto: ContactDto) {
    return this.prisma.contactMessage.create({
      data: {
        name: dto.name,
        email: dto.email.toLowerCase(),
        phone: dto.phone ?? null,
        subject: dto.subject ?? "Website enquiry",
        message: dto.message,
      },
    });
  }

  createDemoRequest(dto: DemoRequestDto) {
    return this.prisma.demoRequest.create({
      data: {
        name: dto.name,
        email: dto.email.toLowerCase(),
        organization: dto.organization,
        role: dto.role ?? null,
        country: dto.country ?? "KE",
        message: dto.message ?? null,
      },
    });
  }

  recordEvent(
    name: string,
    properties: Record<string, unknown> | undefined,
    sessionId: string | undefined,
    context: { tenantId?: string; userId?: string },
  ) {
    return this.prisma.analyticsEvent.create({
      data: {
        name,
        properties: (properties ?? {}) as object,
        sessionId: sessionId ?? null,
        tenantId: context.tenantId ?? null,
        userId: context.userId ?? null,
      },
    });
  }

  recordConsent(
    dto: { kind: string; version?: string; granted: boolean },
    context: { tenantId?: string; userId?: string; ip?: string; userAgent?: string },
  ) {
    return this.prisma.consentRecord.create({
      data: {
        kind: dto.kind,
        version: dto.version ?? "1.0",
        granted: dto.granted,
        tenantId: context.tenantId ?? null,
        userId: context.userId ?? null,
        ip: context.ip ?? null,
        userAgent: context.userAgent ?? null,
      },
    });
  }

  async summary(tenantId: string) {
    const [
      farmers,
      farms,
      alerts,
      loans,
      policies,
      listings,
      notifications,
    ] = await Promise.all([
      this.prisma.farmer.count({ where: { tenantId } }),
      this.prisma.farm.count({ where: { tenantId } }),
      this.prisma.alerts.count({ where: { tenantId } }),
      this.prisma.loanApplication.count({ where: { tenantId } }),
      this.prisma.insurancePolicy.count({ where: { tenantId } }),
      this.prisma.marketListing.count({ where: { tenantId } }),
      this.prisma.notification.count({ where: { tenantId } }),
    ]);
    return {
      tenantId,
      farmers,
      farms,
      alerts,
      loans,
      policies,
      listings,
      notifications,
      generatedAt: new Date().toISOString(),
    };
  }

  async exportCsv(tenantId: string, entity: string): Promise<string> {
    const allowed: Record<string, () => Promise<Record<string, unknown>[]>> = {
      farmers: () =>
        this.prisma.farmer.findMany({ where: { tenantId }, take: 5000 }) as any,
      alerts: () =>
        this.prisma.alerts.findMany({ where: { tenantId }, take: 5000 }) as any,
      loans: () =>
        this.prisma.loanApplication.findMany({
          where: { tenantId },
          take: 5000,
        }) as any,
      listings: () =>
        this.prisma.marketListing.findMany({
          where: { tenantId },
          take: 5000,
        }) as any,
    };
    const loader = allowed[entity];
    if (!loader) throw new NotFoundException(`Unknown export entity: ${entity}`);
    const rows = await loader();
    if (rows.length === 0) return "id\n";
    const headers = Object.keys(rows[0]);
    const escape = (value: unknown) => {
      const text =
        value instanceof Date
          ? value.toISOString()
          : typeof value === "object" && value !== null
            ? JSON.stringify(value)
            : String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };
    return [
      headers.join(","),
      ...rows.map((row) => headers.map((header) => escape(row[header])).join(",")),
    ].join("\n");
  }

  auditLogs(tenantId: string) {
    return this.prisma.auditLog.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
  }
}
