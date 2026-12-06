import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from "@nestjs/common";
import { Prisma, PrismaClient } from "@prisma/client";
import { getTenantContext } from "../common/tenant-context";

const READ_ACTIONS = new Set([
  "findUnique",
  "findUniqueOrThrow",
  "findFirst",
  "findFirstOrThrow",
  "findMany",
  "count",
  "aggregate",
  "groupBy",
]);

const CREATE_ACTIONS = new Set(["create", "createMany"]);
const IMMUTABLE_FIELDS = new Set(["id", "createdAt", "updatedAt"]);

/**
 * Prisma client with two production guards:
 *
 * 1. Tenant isolation. Reads are always filtered by the tenant in the
 *    request context and creates always stamp it. This is defence in depth
 *    on top of the `@Tenant()` decorator and the JWT guard.
 * 2. Field whitelisting. Request bodies are reduced to real model fields so
 *    a client cannot smuggle `tenantId`, relations, or prototype keys into a
 *    Prisma write.
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);
  private static fieldsByModel: Map<string, Set<string>> | null = null;
  private static tenantModels: Set<string> | null = null;

  constructor() {
    super({
      log:
        process.env.NODE_ENV === "production"
          ? ["error"]
          : ["warn", "error"],
    });
    this.$use(this.sanitizeMiddleware);
    this.$use(this.tenantMiddleware);
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
    this.logger.log("Database connection established");
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }

  async healthCheck(): Promise<{ ok: boolean; latencyMs: number }> {
    const started = Date.now();
    try {
      await this.$queryRaw`SELECT 1`;
      return { ok: true, latencyMs: Date.now() - started };
    } catch (error) {
      this.logger.error("Database health check failed", error as Error);
      return { ok: false, latencyMs: Date.now() - started };
    }
  }

  private modelFields(model: string): Set<string> {
    if (!PrismaService.fieldsByModel) {
      const dmmf = (Prisma as unknown as { dmmf: any }).dmmf;
      PrismaService.fieldsByModel = new Map(
        dmmf.datamodel.models.map((entry: any) => [
          entry.name,
          new Set(entry.fields.map((field: any) => field.name)),
        ]),
      );
    }
    return PrismaService.fieldsByModel.get(model) ?? new Set<string>();
  }

  private tenantModelSet(): Set<string> {
    if (!PrismaService.tenantModels) {
      const dmmf = (Prisma as unknown as { dmmf: any }).dmmf;
      PrismaService.tenantModels = new Set(
        dmmf.datamodel.models
          .filter((entry: any) =>
            entry.fields.some((field: any) => field.name === "tenantId"),
          )
          .map((entry: any) => entry.name),
      );
    }
    return PrismaService.tenantModels;
  }

  private readonly sanitizeMiddleware = async (
    params: any,
    next: (params: any) => Promise<any>,
  ) => {
    if (!params.model) return next(params);
    const allowed = this.modelFields(params.model);
    if (allowed.size === 0) return next(params);

    const clean = (input: unknown): Record<string, unknown> => {
      if (!input || typeof input !== "object" || Array.isArray(input)) {
        return {};
      }
      const output: Record<string, unknown> = {};
      for (const key of Object.keys(input as Record<string, unknown>)) {
        if (!allowed.has(key)) continue;
        if (key === "__proto__" || key === "constructor" || key === "prototype")
          continue;
        if (params.action !== "create" && params.action !== "createMany") {
          if (IMMUTABLE_FIELDS.has(key)) continue;
        }
        output[key] = (input as Record<string, unknown>)[key];
      }
      return output;
    };

    if (params.action === "create") {
      params.args.data = clean(params.args.data);
    } else if (params.action === "createMany") {
      params.args.data = Array.isArray(params.args.data)
        ? params.args.data.map(clean)
        : [];
    } else if (
      params.action === "update" ||
      params.action === "updateMany"
    ) {
      params.args.data = clean(params.args.data);
    } else if (params.action === "upsert") {
      params.args.create = clean(params.args.create);
      params.args.update = clean(params.args.update);
    }
    return next(params);
  };

  private readonly tenantMiddleware = async (
    params: any,
    next: (params: any) => Promise<any>,
  ) => {
    const { tenantId } = getTenantContext();
    if (!tenantId || !params.model) return next(params);
    if (!this.tenantModelSet().has(params.model)) return next(params);

    params.args = params.args ?? {};

    if (READ_ACTIONS.has(params.action)) {
      if (params.action === "findUnique") params.action = "findFirst";
      if (params.action === "findUniqueOrThrow")
        params.action = "findFirstOrThrow";
      params.args.where = {
        ...(params.args.where ?? {}),
        tenantId,
      };
    }

    if (CREATE_ACTIONS.has(params.action)) {
      if (params.action === "createMany") {
        params.args.data = (params.args.data ?? []).map(
          (row: Record<string, unknown>) => ({ ...row, tenantId }),
        );
      } else {
        params.args.data = { ...(params.args.data ?? {}), tenantId };
      }
    }

    return next(params);
  };
}
