import { HealthController } from "./health.controller";

describe("HealthController", () => {
  it("reports liveness", () => {
    const controller = new HealthController({} as any);
    const result = controller.health();
    expect(result.status).toBe("ok");
    expect(result.service).toBe("climateos-api");
  });

  it("reports readiness from the database check", async () => {
    const controller = new HealthController({
      healthCheck: async () => ({ ok: true, latencyMs: 3 }),
    } as any);
    const result = await controller.ready();
    expect(result.status).toBe("ready");
    expect(result.checks.database.ok).toBe(true);
  });

  it("degrades when the database is down", async () => {
    const controller = new HealthController({
      healthCheck: async () => ({ ok: false, latencyMs: 10 }),
    } as any);
    const result = await controller.ready();
    expect(result.status).toBe("degraded");
  });
});
