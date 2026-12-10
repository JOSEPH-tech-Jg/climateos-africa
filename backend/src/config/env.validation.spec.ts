import { collectProductionErrors, validateEnv } from "./env.validation";

const secureProduction = {
  NODE_ENV: "production",
  COOKIE_SECURE: "true",
  EXPOSE_OTP: "false",
  JWT_ACCESS_SECRET: "a".repeat(48),
  JWT_REFRESH_SECRET: "b".repeat(48),
  DATABASE_URL: "postgresql://user:pass@db:5432/climateos?schema=public",
  WEB_ORIGIN: "https://app.climateos.africa",
};

describe("production environment validation", () => {
  it("does not block development", () => {
    expect(
      collectProductionErrors({
        NODE_ENV: "development",
        COOKIE_SECURE: "false",
        EXPOSE_OTP: "true",
      }),
    ).toEqual([]);
  });

  it("accepts a secure production configuration", () => {
    expect(collectProductionErrors({ ...secureProduction })).toEqual([]);
  });

  it("rejects insecure cookies, exposed OTPs and http origins", () => {
    const errors = collectProductionErrors({
      ...secureProduction,
      COOKIE_SECURE: "false",
      EXPOSE_OTP: "true",
      WEB_ORIGIN: "http://app.climateos.africa",
    });

    expect(errors.join("\n")).toMatch(/COOKIE_SECURE/);
    expect(errors.join("\n")).toMatch(/EXPOSE_OTP/);
    expect(errors.join("\n")).toMatch(/https/);
  });

  it("rejects missing, short, shared and placeholder secrets", () => {
    const errors = collectProductionErrors({
      ...secureProduction,
      JWT_ACCESS_SECRET: "short",
      JWT_REFRESH_SECRET: "short",
      DATABASE_URL: "",
    });

    const joined = errors.join("\n");
    expect(joined).toMatch(/at least 32 characters/);
    expect(joined).toMatch(/must be different/);
    expect(joined).toMatch(/DATABASE_URL/);
  });

  it("rejects repository placeholder secrets", () => {
    const errors = collectProductionErrors({
      ...secureProduction,
      JWT_ACCESS_SECRET: "local-compose-access-secret-change-me-please",
    });

    expect(errors.join("\n")).toMatch(/placeholder/);

    const templateErrors = collectProductionErrors({
      ...secureProduction,
      JWT_ACCESS_SECRET: "replace-with-at-least-32-random-characters",
    });

    expect(templateErrors.join("\n")).toMatch(/placeholder/);
  });

  it("supplies local defaults outside production", () => {
    const config = validateEnv({ NODE_ENV: "development" });

    expect(String(config.DATABASE_URL)).toContain("localhost");
    expect(config.JWT_ACCESS_SECRET).toBeDefined();
    expect(config.JWT_REFRESH_SECRET).toBeDefined();
  });

  it("throws instead of booting with an insecure production config", () => {
    expect(() => validateEnv({ NODE_ENV: "production" })).toThrow(
      /Insecure production configuration/,
    );
  });
});
