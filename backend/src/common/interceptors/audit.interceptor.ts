import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";
import { PrismaService } from "../../prisma/prisma.service";

const MUTATING = new Set(["POST", "PUT", "PATCH", "DELETE"]);

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private readonly prisma: PrismaService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    if (!MUTATING.has(request.method)) return next.handle();

    return next.handle().pipe(
      tap({
        next: () => {
          void this.record(request, "success");
        },
        error: () => {
          void this.record(request, "failure");
        },
      }),
    );
  }

  private async record(request: any, outcome: string): Promise<void> {
    try {
      const user = request.user;
      await this.prisma.auditLog.create({
        data: {
          tenantId: user?.tenantId ?? null,
          actorId: user?.id ?? null,
          action: `${request.method} ${request.route?.path ?? request.url}`,
          entity: request.route?.path ?? request.url,
          entityId: request.params?.id ?? null,
          ip: request.ip ?? null,
          userAgent: request.headers?.["user-agent"] ?? null,
          metadata: { outcome },
        },
      });
    } catch {
      // Auditing must never take down a request.
    }
  }
}
