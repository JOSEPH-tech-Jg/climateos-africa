import type { Role, User } from "@climateos/utilities";
import type { AuthService } from "./auth.service";

export class RegisterController {
  constructor(private readonly auth: AuthService) {}

  handle(body: unknown) {
    const input = body as { email?: string; fullName?: string; password?: string; role?: Role; organization?: string; country?: User["country"] };
    if (!input?.email || !input.password || !input.fullName || !input.role || !input.organization || !input.country) {
      throw new Error("Registration is missing required fields");
    }
    return this.auth.register({
      email: input.email,
      fullName: input.fullName,
      password: input.password,
      role: input.role,
      organization: input.organization,
      country: input.country,
    });
  }
}
