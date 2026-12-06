import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { AuthUser } from "../interfaces/auth-user.interface";

export const CurrentUser = createParamDecorator(
  (field: keyof AuthUser | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user as AuthUser | undefined;
    if (!user) return undefined;
    return field ? user[field] : user;
  },
);
