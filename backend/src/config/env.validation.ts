/**
 * Fails fast on unsafe production configuration and supplies local defaults
 * so `npm run dev` works without a hand-written .env on day one.
 *
 * `assertProductionEnv()` is called before the Nest application boots so the
 * API never starts with repository placeholder secrets, exposed OTPs, plain
 * HTTP origins or non-secure cookies in production.
 */

export type EnvSource = Record<string, string | undefined>;

const PLACEHOLDER_MARKERS = [
  "change-me",
  "changeme",
  "replace-with",
  "replace_me",
  "replace-me",
  "local-compose",
  "ci-access-secret",
  "ci-refresh-secret",
  "test-secret",
  "placeholder",
];

export function collectProductionErrors(env: EnvSource): string[] {
  if (env.NODE_ENV !== "production") return [];

  const errors: string[] = [];

  if (env.COOKIE_SECURE !== "true") {
    errors.push('COOKIE_SECURE must be "true" in production.');
  }
  if (env.EXPOSE_OTP === "true") {
    errors.push(
      'EXPOSE_OTP must not be "true" in production; it returns one-time codes in API responses.',
    );
  }

  const accessSecret = String(env.JWT_ACCESS_SECRET ?? "").trim();
  const refreshSecret = String(env.JWT_REFRESH_SECRET ?? "").trim();

  for (const [name, value] of [
    ["JWT_ACCESS_SECRET", accessSecret],
    ["JWT_REFRESH_SECRET", refreshSecret],
  ] as const) {
    if (!value) {
      errors.push(`${name} is required.`);
      continue;
    }
    if (value.length < 32) {
      errors.push(`${name} must be at least 32 characters.`);
    }
    if (
      PLACEHOLDER_MARKERS.some((marker) => value.toLowerCase().includes(marker))
    ) {
      errors.push(`${name} looks like a placeholder; generate a random value.`);
    }
  }

  if (accessSecret && refreshSecret && accessSecret === refreshSecret) {
    errors.push(
      "JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be different values.",
    );
  }

  if (!env.DATABASE_URL) {
    errors.push("DATABASE_URL is required.");
  }

  const origins = String(env.WEB_ORIGIN ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (origins.length === 0) {
    errors.push("WEB_ORIGIN is required (comma-separated https origins).");
  }
  for (const origin of origins) {
    if (!/^https:\/\//i.test(origin)) {
      errors.push(`WEB_ORIGIN must use https in production: ${origin}`);
    }
  }

  return errors;
}

export function validateEnv(config: Record<string, unknown>) {
  const env = config as EnvSource;
  const isProduction = env.NODE_ENV === "production";

  const errors = collectProductionErrors(env);
  if (errors.length > 0) {
    throw new Error(
      ["Insecure production configuration:", ...errors.map((error) => `- ${error}`)].join(
        "\n",
      ),
    );
  }

  if (!config.DATABASE_URL) {
    if (isProduction) {
      throw new Error("DATABASE_URL is required in production");
    }
    config.DATABASE_URL =
      "postgresql://climateos:climateos@localhost:5432/climateos?schema=public";
  }

  const secrets = ["JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET"] as const;
  for (const key of secrets) {
    if (!config[key]) {
      if (isProduction) throw new Error(`${key} is required in production`);
      config[key] = `local-development-${key.toLowerCase()}-change-me`;
    }
  }

  return config;
}

export function assertProductionEnv(env: EnvSource = process.env): void {
  const errors = collectProductionErrors(env);
  if (errors.length === 0) return;

  console.error(
    [
      "",
      "Refusing to start: insecure production configuration.",
      ...errors.map((error) => `  - ${error}`),
      "",
      "See backend/.env.example for the required values.",
      "",
    ].join("\n"),
  );
  process.exit(1);
}
