import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { tenantStorage } from "../tenant-context";

@Injectable()
export class TenantContextInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return tenantStorage.run(
      {
        tenantId: user?.tenantId,
        userId: user?.id,
        role: user?.role,
      },
      () => next.handle(),
    );
  }
}
