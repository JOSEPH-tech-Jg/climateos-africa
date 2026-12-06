/**
 * Fails fast on unsafe production configuration and supplies local defaults
 * so `npm run dev` works without a hand-written .env on day one.
 */
export function validateEnv(config: Record<string, unknown>) {
  const isProduction = config.NODE_ENV === "production";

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
    if (isProduction && String(config[key]).length < 32) {
      throw new Error(`${key} must be at least 32 characters in production`);
    }
  }

  if (config.JWT_ACCESS_SECRET === config.JWT_REFRESH_SECRET && isProduction) {
    throw new Error("JWT access and refresh secrets must be different");
  }

  return config;
}
