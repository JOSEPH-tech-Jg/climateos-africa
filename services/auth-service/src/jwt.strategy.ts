import type { User } from "@climateos/utilities";
import type { AuthService } from "./auth.service";

export class JwtStrategy {
  constructor(private readonly auth: AuthService) {}

  fromHeader(authorization: unknown): User {
    if (typeof authorization !== "string" || !authorization.startsWith("Bearer ")) {
      throw new Error("Unauthorized");
    }
    return this.auth.verify(authorization.slice(7));
  }
}
