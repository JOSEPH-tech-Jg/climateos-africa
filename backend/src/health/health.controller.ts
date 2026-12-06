import { Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Public } from "../common/decorators/public.decorator";
import { PrismaService } from "../prisma/prisma.service";

@ApiTags("System")
@Controller()
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Get("health")
  health() {
    return {
      status: "ok",
      service: "climateos-api",
      version: process.env.npm_package_version ?? "1.0.0",
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    };
  }

  @Public()
  @Get("ready")
  async ready() {
    const db = await this.prisma.healthCheck();
    return {
      status: db.ok ? "ready" : "degraded",
      checks: { database: db },
      timestamp: new Date().toISOString(),
    };
  }
}
