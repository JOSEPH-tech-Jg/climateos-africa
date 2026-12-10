import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";

/**
 * Blocks every non-essential route for an account that still holds an
 * operator-issued temporary password. Only the endpoints needed to read the
 * session, rotate tokens and set a new password stay open.
 */
const ALLOWED_PATHS = [
  "/api/auth/change-password",
  "/api/auth/me",
  "/api/auth/logout",
  "/api/auth/refresh",
];

@Injectable()
export class PasswordChangeGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    if (!request.user?.mustChangePassword) return true;

    const path = String(request.path ?? request.url ?? "").split("?")[0];
    if (ALLOWED_PATHS.some((allowed) => path === allowed)) return true;

    throw new ForbiddenException(
      "Set a new password before using the rest of the platform.",
    );
  }
}
