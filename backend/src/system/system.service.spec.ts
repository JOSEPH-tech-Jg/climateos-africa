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
