import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import type { Request, Response } from "express";
import { Public } from "../common/decorators/public.decorator";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import type { AuthUser } from "../common/interfaces/auth-user.interface";
import { AuthService } from "./auth.service";
import { DEMO_ACCOUNTS } from "./demo-accounts";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { VerifyOtpDto } from "./dto/verify-otp.dto";
import { ForgotPasswordDto, ResetPasswordDto } from "./dto/reset-password.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { MfaCodeDto } from "./dto/mfa.dto";

const ACCESS_COOKIE = "climateos_access";
const REFRESH_COOKIE = "climateos_refresh";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly config: ConfigService,
  ) {}

  @Public()
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @Post("register")
  async register(
    @Body() dto: RegisterDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.auth.register(dto);
  }

  @Public()
  @Throttle({ default: { limit: 12, ttl: 60_000 } })
  @HttpCode(200)
  @Post("verify-otp")
  async verifyOtp(
    @Body() dto: VerifyOtpDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const tokens = await this.auth.verifyOtp(dto);
    this.setCookies(res, tokens);
    return tokens;
  }

  @Public()
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @HttpCode(200)
  @Post("login")
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const tokens = await this.auth.login(dto);
    this.setCookies(res, tokens);
    return tokens;
  }

  @Public()
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @HttpCode(200)
  @Post("refresh")
  async refresh(
    @Req() req: Request,
    @Body() body: { refreshToken?: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const token = body?.refreshToken ?? req.cookies?.[REFRESH_COOKIE];
    if (!token) throw new UnauthorizedException("Missing refresh token.");
    const tokens = await this.auth.refresh(token);
    this.setCookies(res, tokens);
    return tokens;
  }

  @Public()
  @HttpCode(200)
  @Post("logout")
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await this.auth.logout(
      req.cookies?.[REFRESH_COOKIE] ?? req.body?.refreshToken,
    );
    res.clearCookie(ACCESS_COOKIE, { path: "/" });
    res.clearCookie(REFRESH_COOKIE, { path: "/" });
    return { message: "Signed out." };
  }

  @Public()
  @Throttle({ default: { limit: 6, ttl: 60_000 } })
  @HttpCode(200)
  @Post("forgot-password")
  async forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.auth.forgotPassword(dto.identifier);
  }

  @Public()
  @Throttle({ default: { limit: 8, ttl: 60_000 } })
  @HttpCode(200)
  @Post("reset-password")
  async resetPassword(@Body() dto: ResetPasswordDto) {
    return this.auth.resetPassword(dto.identifier, dto.code, dto.newPassword);
  }

  /**
   * Returns demo shortcuts only when demo mode is explicitly enabled. In a
   * pilot deployment this returns an empty list and no credentials exist in
   * the client bundle.
   */
  @HttpCode(200)
  @Post("change-password")
  async changePassword(
    @CurrentUser() user: AuthUser,
    @Body() dto: ChangePasswordDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const tokens = await this.auth.changePassword(
      user.id,
      dto.currentPassword,
      dto.newPassword,
    );
    this.setCookies(res, tokens);
    return tokens;
  }

  @Public()
  @Get("demo-accounts")
  demoAccounts() {
    const enabled =
      this.config.get("DEMO_MODE") === "true" &&
      (this.config.get("NODE_ENV") !== "production" ||
        this.config.get("ALLOW_DEMO_SEED") === "true");
    return enabled ? DEMO_ACCOUNTS : [];
  }

  @Get("me")
  me(@CurrentUser() user: AuthUser) {
    return this.auth.me(user.id);
  }

  @Post("mfa/setup")
  setupMfa(@CurrentUser() user: AuthUser) {
    return this.auth.setupMfa(user.id);
  }

  @Post("mfa/enable")
  enableMfa(@CurrentUser() user: AuthUser, @Body() dto: MfaCodeDto) {
    return this.auth.enableMfa(user.id, dto.code);
  }

  @Post("mfa/disable")
  disableMfa(@CurrentUser() user: AuthUser, @Body() dto: MfaCodeDto) {
    return this.auth.disableMfa(user.id, dto.code);
  }

  private setCookies(
    res: Response,
    tokens: { accessToken: string; refreshToken: string; expiresIn: number },
  ) {
    const secure =
      this.config.get("COOKIE_SECURE") === "true" ||
      this.config.get("NODE_ENV") === "production";
    const base = {
      httpOnly: true,
      secure,
      sameSite: "lax" as const,
      path: "/",
      ...(this.config.get("COOKIE_DOMAIN")
        ? { domain: this.config.get("COOKIE_DOMAIN") }
        : {}),
    };
    res.cookie(ACCESS_COOKIE, tokens.accessToken, {
      ...base,
      maxAge: tokens.expiresIn * 1000,
    });
    res.cookie(REFRESH_COOKIE, tokens.refreshToken, {
      ...base,
      maxAge: Number(this.config.get("JWT_REFRESH_TTL") ?? 2_592_000) * 1000,
    });
  }
}
