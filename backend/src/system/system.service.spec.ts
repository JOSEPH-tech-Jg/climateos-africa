import { ConflictException } from "@nestjs/common";
import * as bcrypt from "bcryptjs";
import { SystemService } from "./system.service";

describe("SystemService.capabilities", () => {
  const service = new SystemService({} as any);

  it("declares the honesty rule and evidence register", () => {
    const capabilities = service.capabilities();
    expect(capabilities.honesty.rule).toContain(
      "acceptance evidence is produced and reviewed",
    );
    expect(capabilities.honesty.evidenceRegister).toBe(
      "docs/claims-and-evidence.md",
    );
    expect(capabilities.honesty.acceptanceStandard).toBe(
      "CLIMATEOS_VISION_ACCEPTANCE.md",
    );
  });

  it("marks the 99.99% accuracy claim as not approved", () => {
    const capabilities = service.capabilities();
    const accuracy = capabilities.claims.find((claim) =>
      claim.claim.includes("99.99% predictive accuracy"),
    );
    expect(accuracy).toBeDefined();
    expect(accuracy?.status).toBe("not_an_approved_claim");
    expect(accuracy?.verified).toBe(false);
  });

  it("does not mark any mission claim as verified without evidence", () => {
    const capabilities = service.capabilities();
    for (const claim of capabilities.claims) {
      expect(claim.verified).toBe(false);
    }
  });

  it("reports unavailable feeds honestly", () => {
    const capabilities = service.capabilities();
    expect(capabilities.integrationModes.satellite.mode).toBe("unavailable");
    expect(capabilities.integrationModes.iot.mode).toBe("unavailable");
    expect(capabilities.integrationModes.carbonRegistry.mode).toBe("manual");
  });

  it("covers predict, protect, finance, restore and prosper", () => {
    const capabilities = service.capabilities();
    expect(capabilities.outcomes.map((outcome) => outcome.outcome)).toEqual([
      "Predict",
      "Protect",
      "Finance",
      "Restore",
      "Prosper",
    ]);
    for (const outcome of capabilities.outcomes) {
      expect(outcome.unavailable.length).toBeGreaterThan(0);
      expect(outcome.evidence).toMatch(/^docs\/claims-and-evidence\.md#/);
    }
  });

  it("states that the five-million-farmer and twenty-country claims are targets", () => {
    const capabilities = service.capabilities();
    const scaleClaim = capabilities.claims.find((claim) =>
      claim.claim.includes("5 million farmers"),
    );
    expect(scaleClaim?.status).toBe("future_target");
    expect(scaleClaim?.verified).toBe(false);
  });
});

describe("SystemService.provisionUser", () => {
  const build = () => {
    const prisma: any = {
      user: { findFirst: jest.fn(), create: jest.fn() },
      farmer: { create: jest.fn() },
    };
    return { service: new SystemService(prisma), prisma };
  };

  const dto = {
    fullName: "Pilot Farmer",
    email: "Pilot@Example.org",
    phone: "0712345678",
    role: "farmer",
    county: "Nakuru",
    crop: "Maize",
  };

  it("rejects an email or phone that already exists", async () => {
    const { service, prisma } = build();
    prisma.user.findFirst.mockResolvedValue({ id: "existing" });

    await expect(service.provisionUser("org_1", "org_1", dto)).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(prisma.user.create).not.toHaveBeenCalled();
  });

  it("creates an active account that must change its password", async () => {
    const { service, prisma } = build();
    prisma.user.findFirst.mockResolvedValue(null);
    prisma.user.create.mockImplementation(({ data }: any) => ({
      id: "user_1",
      mustChangePassword: data.mustChangePassword,
      ...data,
    }));
    prisma.farmer.create.mockResolvedValue({ id: "farmer_1" });

    const result = await service.provisionUser("org_1", "org_1", dto);

    const created = prisma.user.create.mock.calls[0][0].data;
    expect(created.email).toBe("pilot@example.org");
    expect(created.phone).toBe("+254712345678");
    expect(created.status).toBe("active");
    expect(created.mustChangePassword).toBe(true);
    expect(created.role).toBe("farmer");
    expect(result.user.mustChangePassword).toBe(true);
    expect(result.temporaryPassword).toMatch(/^(?=.*[A-Za-z])(?=.*\d).{16}$/);
    expect(
      await bcrypt.compare(result.temporaryPassword, created.passwordHash),
    ).toBe(true);
    expect(prisma.farmer.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          tenantId: "org_1",
          userId: "user_1",
          county: "Nakuru",
          primaryCrop: "Maize",
        }),
      }),
    );
  });

  it("does not create a farmer profile for other roles", async () => {
    const { service, prisma } = build();
    prisma.user.findFirst.mockResolvedValue(null);
    prisma.user.create.mockImplementation(({ data }: any) => ({
      id: "user_2",
      ...data,
    }));

    await service.provisionUser("org_1", "org_1", { ...dto, role: "ngo" });

    expect(prisma.farmer.create).not.toHaveBeenCalled();
  });
});
