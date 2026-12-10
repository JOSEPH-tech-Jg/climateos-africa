import "reflect-metadata";
import { Logger, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import compression from "compression";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { AppModule } from "./app.module";
import { assertProductionEnv } from "./config/env.validation";

async function bootstrap(): Promise<void> {
  assertProductionEnv();

  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(ConfigService);
  const logger = new Logger("Bootstrap");

  app.setGlobalPrefix("api");
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );
  app.use(compression());
  app.use(cookieParser());

  const origins = String(config.get("WEB_ORIGIN") ?? "http://localhost:3020")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  app.enableCors({
    origin: origins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
    exposedHeaders: ["X-Request-Id"],
    maxAge: 600,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
      forbidUnknownValues: false,
    }),
  );
  app.enableShutdownHooks();

  const docsEnabled =
    config.get("NODE_ENV") !== "production" ||
    config.get("ENABLE_API_DOCS") === "true";

  if (docsEnabled) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle("ClimateOS Africa API")
      .setDescription(
        "Tenant-isolated API for climate resilience, food security, finance, carbon, market and government modules.",
      )
      .setVersion("1.0.0")
      .addBearerAuth()
      .addCookieAuth("climateos_access")
      .build();
    SwaggerModule.setup(
      "api/docs",
      app,
      SwaggerModule.createDocument(app, swaggerConfig),
    );
  }

  const port = Number(config.get("PORT") ?? 4000);
  await app.listen(port, "0.0.0.0");
  logger.log(`ClimateOS API listening on http://localhost:${port}/api`);
  logger.log(
    docsEnabled
      ? `OpenAPI docs on http://localhost:${port}/api/docs`
      : "OpenAPI docs are disabled in this environment.",
  );
}

void bootstrap();
