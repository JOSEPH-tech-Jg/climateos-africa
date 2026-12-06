import type { AuthService } from "./auth.service";

export class LoginController {
  constructor(private readonly auth: AuthService) {}

  handle(body: unknown) {
    const input = body as { email?: string; password?: string; otp?: string };
    if (!input?.email || !input.password) throw new Error("Email and password are required");
    return this.auth.authenticate(input.email, input.password, input.otp);
  }
}
