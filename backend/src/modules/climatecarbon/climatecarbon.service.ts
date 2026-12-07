import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";

const TRADABLE_STATUSES = ["registered", "issued"];

@Injectable()
export class ClimateCarbonService {
  constructor(private prisma: PrismaService) {}

  async getProjects(tenantId: string) {
    return this.prisma.carbonProject.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async createProject(data: any) {
    return this.prisma.carbonProject.create({ data });
  }

  async getMeasurements(tenantId: string, projectId?: string) {
    return this.prisma.carbonMeasurement.findMany({
      where: { tenantId, ...(projectId ? { projectId } : {}) },
      orderBy: { measuredAt: "desc" },
      take: 50,
    });
  }

  async recordMeasurement(data: any) {
    return this.prisma.carbonMeasurement.create({ data });
  }

  async getTrees(tenantId: string, projectId?: string) {
    return this.prisma.treeRecord.findMany({
      where: { tenantId, ...(projectId ? { projectId } : {}) },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
  }

  async createTree(data: any) {
    return this.prisma.treeRecord.create({ data });
  }

  async getCredits(tenantId: string, role: string, status?: string) {
    const buyer = ["carbon_buyer", "agribusiness"].includes(role);
    const where: Record<string, unknown> = { tenantId };
    if (status) {
      if (buyer && ![...TRADABLE_STATUSES, "retired"].includes(status)) {
        throw new BadRequestException(
          "Carbon buyers can only view registered, issued or retired credits.",
        );
      }
      where.status = status;
    } else if (buyer) {
      where.status = { in: [...TRADABLE_STATUSES, "retired"] };
    }
    return this.prisma.carbonCredit.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
    });
  }

  async createCredit(tenantId: string, data: any) {
    const projectId = String(data.projectId ?? "");
    if (!projectId) {
      throw new BadRequestException("projectId is required");
    }
    const project = await this.prisma.carbonProject.findFirst({
      where: { id: projectId, tenantId },
    });
    if (!project) throw new NotFoundException("Carbon project not found");

    const measurements = await this.prisma.carbonMeasurement.findMany({
      where: { tenantId, projectId, verified: true },
    });
    if (measurements.length === 0) {
      throw new BadRequestException(
        "Cannot prepare a credit without at least one independently recorded, verified measurement.",
      );
    }

    const measuredTonnes = measurements.reduce(
      (sum, entry) => sum + (entry.value ?? 0),
      0,
    );
    const tonnes = Number(data.tonnes ?? measuredTonnes);
    if (!Number.isFinite(tonnes) || tonnes <= 0) {
      throw new BadRequestException("tonnes must be a positive number");
    }

    return this.prisma.carbonCredit.create({
      data: {
        tenantId,
        projectId,
        vintage: Number(data.vintage ?? new Date().getFullYear()),
        tonnes,
        status: "verified_mrv",
        priceUsd: Number(data.priceUsd ?? 0),
        metadata: {
          tradable: false,
          registryStatus: "unregistered",
          verificationMethod: "tenant MRV records",
          verifiedMeasurementCount: measurements.length,
          note:
            "MRV verification is internal. The credit is not tradable until a registry record is added.",
        },
      },
    });
  }

  async registerCredit(
    tenantId: string,
    id: string,
    body: Record<string, unknown>,
    user: AuthUser,
  ) {
    const credit = await this.prisma.carbonCredit.findFirst({
      where: { id, tenantId },
    });
    if (!credit) throw new NotFoundException("Carbon credit not found");
    const registryId = String(body.registryId ?? "").trim();
    const registryName = String(body.registryName ?? "").trim();
    if (!registryId || !registryName) {
      throw new BadRequestException(
        "registryName and registryId are required to mark a credit registered.",
      );
    }
    const metadata = {
      ...((credit.metadata as Record<string, unknown> | null) ?? {}),
      tradable: true,
      registryStatus: "registered",
      registryName,
      registryId,
      registryRecordedBy: user.id,
      registryRecordedAt: new Date().toISOString(),
      registryCheck: "manual_record_not_api_verified",
      note:
        "Registry details were entered by an authorized verifier. ClimateOS has not independently queried the registry.",
    };
    return this.prisma.carbonCredit.update({
      where: { id: credit.id },
      data: { status: "registered", metadata },
    });
  }

  async retireCredit(tenantId: string, id: string) {
    const credit = await this.prisma.carbonCredit.findFirst({
      where: { id, tenantId },
    });
    if (!credit) throw new NotFoundException("Carbon credit not found");
    const metadata = {
      ...((credit.metadata as Record<string, unknown> | null) ?? {}),
      tradable: false,
      retiredAt: new Date().toISOString(),
    };
    return this.prisma.carbonCredit.update({
      where: { id: credit.id },
      data: { status: "retired", metadata },
    });
  }

  async verifyMeasurement(
    tenantId: string,
    id: string,
    user: AuthUser,
    body: Record<string, unknown>,
  ) {
    const measurement = await this.prisma.carbonMeasurement.findFirst({
      where: { id, tenantId },
    });
    if (!measurement) throw new NotFoundException("Measurement not found");
    const metadata = {
      ...((measurement.metadata as Record<string, unknown> | null) ?? {}),
      verifiedBy: user.id,
      verifiedAt: new Date().toISOString(),
      verificationNote: body.note ?? null,
      verifierOrganization: body.organization ?? null,
    };
    return this.prisma.carbonMeasurement.update({
      where: { id: measurement.id },
      data: { verified: true, metadata },
    });
  }

  async getVerificationSummary(tenantId: string) {
    const [projects, measurements, credits] = await Promise.all([
      this.prisma.carbonProject.findMany({ where: { tenantId }, take: 100 }),
      this.prisma.carbonMeasurement.findMany({ where: { tenantId }, take: 500 }),
      this.prisma.carbonCredit.findMany({ where: { tenantId }, take: 200 }),
    ]);
    const projectsById = new Map(projects.map((project) => [project.id, project]));
    const byProject = new Map<
      string,
      { projectId: string; projectName: string; verified: number; unverified: number }
    >();
    for (const measurement of measurements) {
      const id = measurement.projectId ?? "unassigned";
      const entry =
        byProject.get(id) ??
        {
          projectId: id,
          projectName: projectsById.get(id)?.name ?? "Unassigned measurements",
          verified: 0,
          unverified: 0,
        };
      if (measurement.verified) entry.verified += 1;
      else entry.unverified += 1;
      byProject.set(id, entry);
    }
    return {
      generatedAt: new Date().toISOString(),
      registryIntegration: "manual",
      projects: [...byProject.values()],
      totals: {
        projects: projects.length,
        measurements: measurements.length,
        verifiedMeasurements: measurements.filter((entry) => entry.verified).length,
        unverifiedMeasurements: measurements.filter((entry) => !entry.verified).length,
        credits: credits.length,
        registeredCredits: credits.filter((credit) => credit.status === "registered").length,
        retiredCredits: credits.filter((credit) => credit.status === "retired").length,
      },
      caveats: [
        "Internal verification records are not the same as an independent registry issuance.",
        "A measurement record alone is not a verified carbon credit.",
        "Registry evidence must be attached before a credit is presented to a buyer.",
      ],
    };
  }

  async getRevenue(tenantId: string) {
    const credits = await this.prisma.carbonCredit.findMany({
      where: { tenantId },
      take: 500,
    });
    const revenueCredits = credits.filter((credit) =>
      [...TRADABLE_STATUSES, "retired"].includes(credit.status),
    );
    const grossUsd = revenueCredits.reduce(
      (sum, credit) => sum + (credit.tonnes ?? 0) * (credit.priceUsd ?? 0),
      0,
    );
    return {
      generatedAt: new Date().toISOString(),
      currency: "USD",
      grossUsd: Math.round(grossUsd * 100) / 100,
      tonnes: revenueCredits.reduce((sum, credit) => sum + (credit.tonnes ?? 0), 0),
      byStatus: TRADABLE_STATUSES.concat("retired").map((status) => ({
        status,
        credits: credits.filter((credit) => credit.status === status).length,
        tonnes: credits
          .filter((credit) => credit.status === status)
          .reduce((sum, credit) => sum + (credit.tonnes ?? 0), 0),
      })),
      settlement: {
        status: "not_connected",
        note:
          "Revenue is an estimate from recorded credit terms. No carbon registry or buyer settlement account is connected.",
      },
    };
  }
}
