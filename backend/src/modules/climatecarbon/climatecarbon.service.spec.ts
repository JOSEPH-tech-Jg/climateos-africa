import { BadRequestException, NotFoundException } from "@nestjs/common";
import { ClimateCarbonService } from "./climatecarbon.service";

function buildPrisma(overrides: Record<string, any> = {}) {
  return {
    carbonProject: {
      findFirst: jest.fn(),
    },
    carbonMeasurement: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
    },
    carbonCredit: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    ...overrides,
  } as any;
}

const verifier = {
  id: "user_verifier",
  email: "verifier@climateos.africa",
  role: "verifier",
  tenantId: "org_demo_ke",
};

describe("ClimateCarbonService credit guard rails", () => {
  it("refuses to prepare a credit without a project id", async () => {
    const service = new ClimateCarbonService(buildPrisma());
    await expect(service.createCredit("org_demo_ke", {})).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });

  it("refuses a project from another tenant", async () => {
    const prisma = buildPrisma();
    prisma.carbonProject.findFirst.mockResolvedValue(null);
    const service = new ClimateCarbonService(prisma);
    await expect(
      service.createCredit("org_demo_ke", { projectId: "project_other" }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it("refuses a credit when no independently verified measurement exists", async () => {
    const prisma = buildPrisma();
    prisma.carbonProject.findFirst.mockResolvedValue({ id: "project_1" });
    prisma.carbonMeasurement.findMany.mockResolvedValue([]);
    const service = new ClimateCarbonService(prisma);
    await expect(
      service.createCredit("org_demo_ke", { projectId: "project_1" }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.carbonCredit.create).not.toHaveBeenCalled();
  });

  it("creates a non-tradable verified_mrv credit from verified measurements", async () => {
    const prisma = buildPrisma();
    prisma.carbonProject.findFirst.mockResolvedValue({ id: "project_1" });
    prisma.carbonMeasurement.findMany.mockResolvedValue([
      { id: "m1", value: 0.6, verified: true },
      { id: "m2", value: 0.4, verified: true },
    ]);
    prisma.carbonCredit.create.mockImplementation(({ data }: any) =>
      Promise.resolve({ id: "credit_1", ...data }),
    );
    const service = new ClimateCarbonService(prisma);

    const credit = await service.createCredit("org_demo_ke", {
      projectId: "project_1",
      vintage: 2026,
      priceUsd: 12,
    });

    expect(credit.status).toBe("verified_mrv");
    expect(credit.tonnes).toBeCloseTo(1);
    const meta = (credit.metadata ?? {}) as Record<string, unknown>;
    expect(meta.tradable).toBe(false);
    expect(meta.registryStatus).toBe("unregistered");
  });

  it("requires a registry name and id before registration", async () => {
    const prisma = buildPrisma();
    prisma.carbonCredit.findFirst.mockResolvedValue({
      id: "credit_1",
      tenantId: "org_demo_ke",
      metadata: {},
    });
    const service = new ClimateCarbonService(prisma);

    await expect(
      service.registerCredit("org_demo_ke", "credit_1", {}, verifier),
    ).rejects.toBeInstanceOf(BadRequestException);
    await expect(
      service.registerCredit(
        "org_demo_ke",
        "credit_1",
        { registryName: "Demo Registry" },
        verifier,
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.carbonCredit.update).not.toHaveBeenCalled();
  });

  it("records registration as a manual, non-API-verified step", async () => {
    const prisma = buildPrisma();
    prisma.carbonCredit.findFirst.mockResolvedValue({
      id: "credit_1",
      tenantId: "org_demo_ke",
      metadata: { tradable: false },
    });
    prisma.carbonCredit.update.mockImplementation(({ data }: any) =>
      Promise.resolve({ id: "credit_1", ...data }),
    );
    const service = new ClimateCarbonService(prisma);

    const credit = await service.registerCredit(
      "org_demo_ke",
      "credit_1",
      { registryName: "Demo Registry", registryId: "REG-1" },
      verifier,
    );

    expect(credit.status).toBe("registered");
    const meta = (credit.metadata ?? {}) as Record<string, unknown>;
    expect(meta.tradable).toBe(true);
    expect(meta.registryRecordedBy).toBe("user_verifier");
    expect(meta.registryCheck).toBe("manual_record_not_api_verified");
  });

  it("retirement always removes tradability", async () => {
    const prisma = buildPrisma();
    prisma.carbonCredit.findFirst.mockResolvedValue({
      id: "credit_1",
      tenantId: "org_demo_ke",
      metadata: { tradable: true },
    });
    prisma.carbonCredit.update.mockImplementation(({ data }: any) =>
      Promise.resolve({ id: "credit_1", ...data }),
    );
    const service = new ClimateCarbonService(prisma);

    const credit = await service.retireCredit("org_demo_ke", "credit_1");
    expect(credit.status).toBe("retired");
    const meta = (credit.metadata ?? {}) as Record<string, unknown>;
    expect(meta.tradable).toBe(false);
  });

  it("hides unregistered credits from carbon buyers", async () => {
    const prisma = buildPrisma();
    prisma.carbonCredit.findMany.mockResolvedValue([]);
    const service = new ClimateCarbonService(prisma);

    await service.getCredits("org_demo_ke", "carbon_buyer");
    expect(prisma.carbonCredit.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          status: { in: ["registered", "issued", "retired"] },
        }),
      }),
    );
  });

  it("rejects a buyer asking for a pre-registry status", async () => {
    const service = new ClimateCarbonService(buildPrisma());
    await expect(
      service.getCredits("org_demo_ke", "carbon_buyer", "verified_mrv"),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
