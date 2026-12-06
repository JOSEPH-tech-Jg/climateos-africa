import { serve } from "@climateos/server-kit";
import { AuthService } from "./auth.service";
import { JwtStrategy } from "./jwt.strategy";
import { PermissionsService } from "./permissions.service";
import { LoginController } from "./login.controller";
import { RegisterController } from "./register.controller";

const auth = new AuthService();
const tokens = new JwtStrategy(auth);
const permissions = new PermissionsService();
const login = new LoginController(auth);
const register = new RegisterController(auth);

serve("auth-service", Number(process.env.PORT ?? 8000), {
  "POST /login": ({ body }) => login.handle(body),
  "POST /register": ({ body }) => register.handle(body),
  "GET /session": ({ query }) => tokens.fromHeader(query.get("authorization") ?? ""),
  "GET /permissions": ({ query }) => {
    const role = query.get("role");
    if (!role) throw new Error("Role is required");
    return { role, permissions: permissions.list(role as never) };
  },
});
