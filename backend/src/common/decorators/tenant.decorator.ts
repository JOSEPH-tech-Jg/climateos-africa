import { createParamDecorator, ExecutionContext } from "@nestjs/common";

/**
 * Returns the tenant bound to the authenticated session. Never trust a
 * tenantId supplied by the client in a query string or body.
 */
export const Tenant = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user?.tenantId as string;
  },
);
