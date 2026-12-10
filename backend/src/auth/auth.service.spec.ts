import * as bcrypt from "bcryptjs";
import {
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthService } from "./auth.service";

const config = {
  get: (key: string) =>
    ({
      EXPOSE_OTP: "true",
      JWT_ACCESS_TTL: 900,
      JWT_REFRESH_TTL: 3600,
      JWT_ACCESS_SECRET: "test-secret",
    })[key],
};

function buildService(overrides: Partial<Record<string, any>> = {}) {
  const prisma: any = {
    user: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    organization: { create: jest.fn() },
    farmer: { create: jest.fn(), findFirst: jest.fn() },
    consentRecord: { create: jest.fn() },
    otpCode: {
      updateMany: jest.fn(),
      create: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
    },
    refreshToken: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
    },
    $transaction: jest.fn(),
    ...overrides,
  };
  const jwt: any = { signAsync: jest.fn().mockResolvedValue("access-token") };
  const sms: any = { sendOtp: jest.fn().mockResolvedValue({ status: "sent" }) };
  return {
    service: new AuthService(prisma, jwt, config as any, sms),
    prisma,
    jwt,
    sms,
  };
}

const registerDto = {
  fullName: "Wanjiku Kamau",
  email: "wanjiku@example.com",
  phone: "0712345678",
  password: "StrongPass123!",
  county: "Nakuru",
  crop: "Maize",
  farmSizeHa: 4.2,
  country: "KE" as const,
  language: "en" as const,
  consent: true,
  acceptedTerms: true,
};

describe("AuthService", () => {
  it("requires consent and terms", async () => {
    const { service } = buildService();
    await expect(
      service.register({ ...registerDto, consent: false }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it("rejects duplicate accounts", async () => {
    const { service, prisma } = buildService();
    prisma.user.findFirst.mockResolvedValue({ id: "existing" });
    await expect(service.register(registerDto)).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it("registers a farmer with hashed password and OTP", async () => {
    const { service, prisma, sms } = buildService();
    prisma.user.findFirst.mockResolvedValue(null);
    prisma.organization.create.mockResolvedValue({ id: "org_1" });
    prisma.user.create.mockResolvedValue({
      id: "user_1",
      tenantId: "org_1",
      email: registerDto.email,
    });
    prisma.farmer.create.mockResolvedValue({ id: "farmer_1" });
    prisma.otpCode.create.mockResolvedValue({ id: "otp_1" });

    const result = await service.register(registerDto);

    expect(result.devCode).toMatch(/^\d{6}$/);
    expect(prisma.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          email: registerDto.email,
          tenantId: "org_1",
          status: "pending",
        }),
      }),
    );
    const storedHash = prisma.user.create.mock.calls[0][0].data.passwordHash;
    expect(storedHash).not.toBe(registerDto.password);
    expect(await bcrypt.compare(registerDto.password, storedHash)).toBe(true);
    expect(sms.sendOtp).toHaveBeenCalledWith(
      "+254712345678",
      result.devCode,
      "org_1",
      "user_1",
    );
  });

  it("rejects a wrong password", async () => {
    const { service, prisma } = buildService();
    prisma.user.findFirst.mockResolvedValue({
      id: "user_1",
      email: registerDto.email,
      passwordHash: await bcrypt.hash("correct-password", 4),
      role: "farmer",
      tenantId: "org_1",
      organizationId: "org_1",
      status: "active",
      mfaEnabled: false,
      language: "en",
    });
    await expect(
      service.login({ identifier: registerDto.email, password: "wrong-password" }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it("issues tokens for a valid login", async () => {
    const { service, prisma } = buildService();
    prisma.user.findFirst.mockResolvedValue({
      id: "user_1",
      email: registerDto.email,
      passwordHash: await bcrypt.hash("correct-password", 4),
      role: "farmer",
      tenantId: "org_1",
      organizationId: "org_1",
      status: "active",
      mfaEnabled: false,
      language: "en",
    });
    prisma.user.update.mockResolvedValue({});
    prisma.refreshToken.create.mockResolvedValue({});

    const result = await service.login({
      identifier: registerDto.email,
      password: "correct-password",
    });

    expect(result.accessToken).toBe("access-token");
    expect(result.refreshToken).toHaveLength(96);
    expect(prisma.refreshToken.create).toHaveBeenCalled();
  });

  it("rejects an invalid OTP", async () => {
    const { service, prisma } = buildService();
    prisma.user.findFirst.mockResolvedValue({
      id: "user_1",
      phone: "+254712345678",
    });
    prisma.otpCode.findFirst.mockResolvedValue({
      codeHash: "not-the-code",
    });
    await expect(
      service.verifyOtp({ identifier: "+254712345678", code: "000000" }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  describe("session lifecycle", () => {
    const activeUser = {
      id: "user_1",
      email: "wanjiku@example.com",
      role: "farmer",
      tenantId: "org_1",
      organizationId: "org_1",
      language: "en",
      status: "active",
    };

    it("rejects a missing refresh token", async () => {
      const { service } = buildService();
      await expect(service.refresh("")).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
    });

    it("rejects a revoked refresh token", async () => {
      const { service, prisma } = buildService();
      prisma.refreshToken.findUnique.mockResolvedValue({
        id: "rt_1",
        userId: "user_1",
        revokedAt: new Date(),
        expiresAt: new Date(Date.now() + 60_000),
      });

      await expect(service.refresh("raw-token")).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
      expect(prisma.refreshToken.create).not.toHaveBeenCalled();
    });

    it("rejects an expired refresh token", async () => {
      const { service, prisma } = buildService();
      prisma.refreshToken.findUnique.mockResolvedValue({
        id: "rt_1",
        userId: "user_1",
        revokedAt: null,
        expiresAt: new Date(Date.now() - 60_000),
      });

      await expect(service.refresh("raw-token")).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
    });

    it("rotates a valid refresh token and revokes the old one", async () => {
      const { service, prisma } = buildService();
      prisma.refreshToken.findUnique.mockResolvedValue({
        id: "rt_1",
        userId: "user_1",
        revokedAt: null,
        expiresAt: new Date(Date.now() + 60_000),
      });
      prisma.user.findUnique.mockResolvedValue(activeUser);
      prisma.refreshToken.update.mockResolvedValue({});
      prisma.refreshToken.create.mockResolvedValue({});

      const result = await service.refresh("raw-token");

      expect(result.accessToken).toBe("access-token");
      expect(result.refreshToken).toHaveLength(96);
      expect(prisma.refreshToken.update).toHaveBeenCalledWith({
        where: { id: "rt_1" },
        data: { revokedAt: expect.any(Date) },
      });
      expect(prisma.refreshToken.create).toHaveBeenCalled();
    });

    it("revokes the presented token on logout", async () => {
      const { service, prisma } = buildService();
      prisma.refreshToken.updateMany.mockResolvedValue({ count: 1 });

      await service.logout("raw-token");

      expect(prisma.refreshToken.updateMany).toHaveBeenCalledWith({
        where: { tokenHash: expect.any(String), revokedAt: null },
        data: { revokedAt: expect.any(Date) },
      });
    });

    it("does nothing on logout without a token", async () => {
      const { service, prisma } = buildService();
      await service.logout();
      expect(prisma.refreshToken.updateMany).not.toHaveBeenCalled();
    });
  });

  describe("changePassword", () => {
    const userWithPassword = async (password: string) => ({
      id: "user_1",
      email: "wanjiku@example.com",
      role: "farmer",
      tenantId: "org_1",
      organizationId: "org_1",
      language: "en",
      passwordHash: await bcrypt.hash(password, 12),
      mustChangePassword: true,
    });

    it("rejects an incorrect current password", async () => {
      const { service, prisma } = buildService();
      prisma.user.findUnique.mockResolvedValue(
        await userWithPassword("Temporary123"),
      );

      await expect(
        service.changePassword("user_1", "wrong-password", "NewPassword123"),
      ).rejects.toBeInstanceOf(UnauthorizedException);
      expect(prisma.user.update).not.toHaveBeenCalled();
    });

    it("rejects reusing the current password", async () => {
      const { service, prisma } = buildService();
      prisma.user.findUnique.mockResolvedValue(
        await userWithPassword("Temporary123"),
      );

      await expect(
        service.changePassword("user_1", "Temporary123", "Temporary123"),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(prisma.user.update).not.toHaveBeenCalled();
    });

    it("updates the hash, clears the flag and revokes old sessions", async () => {
      const { service, prisma } = buildService();
      prisma.user.findUnique.mockResolvedValue(
        await userWithPassword("Temporary123"),
      );
      prisma.refreshToken.create.mockResolvedValue({});

      const result = await service.changePassword(
        "user_1",
        "Temporary123",
        "NewPassword123",
      );

      expect(result.accessToken).toBe("access-token");
      expect(result.refreshToken).toHaveLength(96);
      const update = prisma.user.update.mock.calls[0][0];
      expect(update.data.mustChangePassword).toBe(false);
      expect(await bcrypt.compare("NewPassword123", update.data.passwordHash)).toBe(true);
      expect(prisma.refreshToken.updateMany).toHaveBeenCalledWith({
        where: { userId: "user_1", revokedAt: null },
        data: { revokedAt: expect.any(Date) },
      });
    });
  });
});
