import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { authenticator } from "otplib";
import { randomBytes } from "node:crypto";
import { PrismaService } from "../prisma/prisma.service";
import { SmsService } from "../integrations/sms/sms.service";
import { generateOtp, safeEqual, sha256 } from "../common/utils/crypto";
import { normalizePhone } from "../common/utils/phone";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { VerifyOtpDto } from "./dto/verify-otp.dto";

const OTP_TTL_MS = 10 * 60 * 1000;

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly sms: SmsService,
  ) {}

  async register(dto: RegisterDto) {
    if (!dto.consent || !dto.acceptedTerms) {
      throw new BadRequestException(
        "Consent to data processing and the terms of service are required.",
      );
    }

    const email = dto.email.trim().toLowerCase();
    const phone = normalizePhone(dto.phone);
    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ email }, { phone }] },
    });
    if (existing) {
      throw new ConflictException(
        "An account already exists for this email or phone number.",
      );
    }

    const organization = await this.prisma.organization.create({
      data: {
        name: `${dto.fullName.trim()}'s farm`,
        kind: "farmer",
        country: dto.country ?? "KE",
      },
    });

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.prisma.user.create({
      data: {
        tenantId: organization.id,
        organizationId: organization.id,
        email,
        phone,
        passwordHash,
        fullName: dto.fullName.trim(),
        role: "farmer",
        country: dto.country ?? "KE",
        status: "pending",
        language: dto.language ?? "en",
      },
    });

    await this.prisma.farmer.create({
      data: {
        tenantId: organization.id,
        userId: user.id,
        name: dto.fullName.trim(),
        phone,
        county: dto.county ?? "Nairobi",
        country: dto.country ?? "KE",
        hectares: dto.farmSizeHa ?? 1,
        primaryCrop: dto.crop ?? "Maize",
      },
    });

    await this.prisma.consentRecord.create({
      data: {
        tenantId: organization.id,
        userId: user.id,
        kind: "registration",
        version: "1.0",
        granted: true,
      },
    });

    const code = await this.createOtp(user.id, phone, "verify");
    await this.sms.sendOtp(phone, code, organization.id, user.id);

    return {
      message:
        "Account created. Enter the six-digit code sent to your phone to finish signing in.",
      userId: user.id,
      phone,
      otpExpiresInSeconds: OTP_TTL_MS / 1000,
      ...(this.config.get("EXPOSE_OTP") === "true" ? { devCode: code } : {}),
    };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const user = await this.findUser(dto.identifier);
    if (!user) throw new UnauthorizedException("Invalid or expired code.");

    const purpose = dto.purpose ?? "verify";
    const record = await this.prisma.otpCode.findFirst({
      where: {
        userId: user.id,
        purpose,
        consumedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });
    if (!record || !safeEqual(record.codeHash, sha256(dto.code))) {
      throw new UnauthorizedException("Invalid or expired code.");
    }

    await this.prisma.otpCode.update({
      where: { id: record.id },
      data: { consumedAt: new Date() },
    });
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        status: "active",
        phoneVerifiedAt: user.phoneVerifiedAt ?? new Date(),
        emailVerifiedAt: user.emailVerifiedAt ?? new Date(),
      },
    });

    const fresh = await this.prisma.user.findUnique({ where: { id: user.id } });
    if (!fresh) throw new UnauthorizedException("Account not found.");
    return this.issueTokens(fresh);
  }

  async login(dto: LoginDto) {
    const user = await this.findUser(dto.identifier);
    if (!user) {
      throw new UnauthorizedException("Email, phone or password is incorrect.");
    }
    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException("Email, phone or password is incorrect.");
    }
    if (user.status !== "active") {
      throw new ForbiddenException(
        "Your account is not verified yet. Enter the code sent to your phone, or request a new code.",
      );
    }
    if (user.mfaEnabled) {
      if (!dto.mfaCode) {
        throw new UnauthorizedException("Enter your authenticator code to continue.");
      }
      const ok = authenticator.verify({
        token: dto.mfaCode,
        secret: user.mfaSecret ?? "",
      });
      if (!ok) throw new UnauthorizedException("Invalid authenticator code.");
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });
    return this.issueTokens(user);
  }

  async refresh(rawToken: string) {
    if (!rawToken) throw new UnauthorizedException("Missing refresh token.");
    const hash = sha256(rawToken);
    const stored = await this.prisma.refreshToken.findUnique({
      where: { tokenHash: hash },
    });
    if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
      throw new UnauthorizedException("Session expired. Please sign in again.");
    }
    const user = await this.prisma.user.findUnique({
      where: { id: stored.userId },
    });
    if (!user || user.status !== "active") {
      throw new UnauthorizedException("Session expired. Please sign in again.");
    }
    await this.prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revokedAt: new Date() },
    });
    return this.issueTokens(user);
  }

  async logout(rawToken?: string) {
    if (rawToken) {
      await this.prisma.refreshToken
        .updateMany({
          where: { tokenHash: sha256(rawToken), revokedAt: null },
          data: { revokedAt: new Date() },
        })
        .catch(() => undefined);
    }
    return { message: "Signed out." };
  }

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException("Account not found.");
    const farmer = await this.prisma.farmer.findFirst({
      where: { userId: user.id },
    });
    return { user: this.sanitizeUser(user), farmer };
  }

  async forgotPassword(identifier: string) {
    const user = await this.findUser(identifier);
    if (user?.phone) {
      const code = await this.createOtp(user.id, user.phone, "reset");
      await this.sms.sendOtp(user.phone, code, user.tenantId, user.id);
    }
    return {
      message:
        "If an account exists, a reset code has been sent. Check your phone.",
    };
  }

  async resetPassword(identifier: string, code: string, newPassword: string) {
    const user = await this.findUser(identifier);
    if (!user) throw new UnauthorizedException("Invalid or expired code.");
    const record = await this.prisma.otpCode.findFirst({
      where: {
        userId: user.id,
        purpose: "reset",
        consumedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });
    if (!record || !safeEqual(record.codeHash, sha256(code))) {
      throw new UnauthorizedException("Invalid or expired code.");
    }
    const passwordHash = await bcrypt.hash(newPassword, 12);
    await this.prisma.$transaction([
      this.prisma.otpCode.update({
        where: { id: record.id },
        data: { consumedAt: new Date() },
      }),
      this.prisma.user.update({
        where: { id: user.id },
        data: { passwordHash },
      }),
      this.prisma.refreshToken.updateMany({
        where: { userId: user.id, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);
    return { message: "Password updated. Sign in with your new password." };
  }

  /**
   * Authenticated password change. Used to replace an operator-issued
   * temporary password on first sign-in. Every other refresh token is revoked
   * so a shared temporary password cannot keep another session alive.
   */
  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException("Account not found.");

    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException("Current password is incorrect.");
    }
    if (await bcrypt.compare(newPassword, user.passwordHash)) {
      throw new BadRequestException(
        "Choose a password you have not used on this account.",
      );
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: user.id },
        data: { passwordHash, mustChangePassword: false },
      }),
      this.prisma.refreshToken.updateMany({
        where: { userId: user.id, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);

    return this.issueTokens({
      ...user,
      mustChangePassword: false,
    });
  }

  async setupMfa(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException("Account not found.");
    const secret = authenticator.generateSecret();
    await this.prisma.user.update({
      where: { id: user.id },
      data: { mfaSecret: secret, mfaEnabled: false },
    });
    return {
      secret,
      otpauthUrl: authenticator.keyuri(user.email, "ClimateOS Africa", secret),
    };
  }

  async enableMfa(userId: string, code: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user?.mfaSecret) throw new BadRequestException("Start MFA setup first.");
    if (!authenticator.verify({ token: code, secret: user.mfaSecret })) {
      throw new UnauthorizedException("Invalid authenticator code.");
    }
    await this.prisma.user.update({
      where: { id: user.id },
      data: { mfaEnabled: true },
    });
    return { message: "Multi-factor authentication enabled." };
  }

  async disableMfa(userId: string, code: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user?.mfaEnabled || !user.mfaSecret) {
      throw new BadRequestException("MFA is not enabled.");
    }
    if (!authenticator.verify({ token: code, secret: user.mfaSecret })) {
      throw new UnauthorizedException("Invalid authenticator code.");
    }
    await this.prisma.user.update({
      where: { id: user.id },
      data: { mfaEnabled: false, mfaSecret: null },
    });
    return { message: "Multi-factor authentication disabled." };
  }

  private async createOtp(
    userId: string,
    identifier: string,
    purpose: string,
  ): Promise<string> {
    await this.prisma.otpCode.updateMany({
      where: { userId, purpose, consumedAt: null },
      data: { consumedAt: new Date() },
    });
    const code = generateOtp();
    await this.prisma.otpCode.create({
      data: {
        userId,
        identifier,
        purpose,
        codeHash: sha256(code),
        expiresAt: new Date(Date.now() + OTP_TTL_MS),
      },
    });
    return code;
  }

  private async findUser(identifier: string) {
    const value = identifier.trim();
    const phone = normalizePhone(value);
    return this.prisma.user.findFirst({
      where: {
        OR: [
          { email: value.toLowerCase() },
          ...(phone ? [{ phone }] : []),
        ],
      },
    });
  }

  private async issueTokens(user: {
    id: string;
    email: string;
    role: string;
    tenantId: string;
    organizationId: string | null;
    language: string;
    mustChangePassword?: boolean;
  }) {
    const accessTtl = Number(this.config.get("JWT_ACCESS_TTL") ?? 900);
    const refreshTtl = Number(this.config.get("JWT_REFRESH_TTL") ?? 2_592_000);
    const accessToken = await this.jwt.signAsync(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
        tenantId: user.tenantId,
        organizationId: user.organizationId,
        language: user.language,
      },
      {
        secret: this.config.get("JWT_ACCESS_SECRET"),
        expiresIn: accessTtl,
      },
    );

    const refreshToken = randomBytes(48).toString("hex");
    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: sha256(refreshToken),
        expiresAt: new Date(Date.now() + refreshTtl * 1000),
      },
    });

    return {
      accessToken,
      refreshToken,
      tokenType: "Bearer",
      expiresIn: accessTtl,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        tenantId: user.tenantId,
        language: user.language,
        mustChangePassword: Boolean(user.mustChangePassword),
      },
    };
  }

  private sanitizeUser(user: {
    id: string;
    email: string;
    phone: string | null;
    fullName: string;
    role: string;
    country: string;
    status: string;
    language: string;
    mfaEnabled: boolean;
    tenantId: string;
    organizationId: string | null;
    mustChangePassword: boolean;
  }) {
    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      fullName: user.fullName,
      role: user.role,
      country: user.country,
      status: user.status,
      language: user.language,
      mfaEnabled: user.mfaEnabled,
      tenantId: user.tenantId,
      organizationId: user.organizationId,
      mustChangePassword: user.mustChangePassword,
    };
  }
}
