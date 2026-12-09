import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { VisionService } from "../vision/vision.service";
import type { AuthUser } from "../../common/interfaces/auth-user.interface";

@Injectable()
export class ClimateFinanceService {
  constructor(
    private prisma: PrismaService,
    private readonly vision: VisionService,
  ) {}

  async getLoans(tenantId: string) {
    return this.prisma.loanApplication.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async createLoan(data: any) {
    return this.prisma.loanApplication.create({ data });
  }

  async getPolicies(tenantId: string) {
    return this.prisma.insurancePolicy.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async createPolicy(data: any) {
    return this.prisma.insurancePolicy.create({ data });
  }

  async getClaims(tenantId: string) {
    return this.prisma.insuranceClaim.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async createClaim(data: any) {
    return this.prisma.insuranceClaim.create({ data });
  }

  async getWallets(tenantId: string) {
    return this.prisma.wallet.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async createWallet(data: any) {
    return this.prisma.wallet.create({ data });
  }

  async getTransactions(tenantId: string) {
    return this.prisma.transaction.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
  }

  async createTransaction(tenantId: string, data: any) {
    const walletId = String(data.walletId ?? "");
    if (!walletId) throw new BadRequestException("walletId is required");
    const wallet = await this.prisma.wallet.findFirst({
      where: { id: walletId, tenantId },
    });
    if (!wallet) throw new NotFoundException("Wallet not found");
    const amount = Number(data.amount ?? 0);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new BadRequestException("amount must be a positive number");
    }
    const kind = data.kind === "debit" ? "debit" : "credit";
    if (kind === "debit" && wallet.balance < amount) {
      throw new BadRequestException("Insufficient recorded wallet balance");
    }
    const delta = kind === "debit" ? -amount : amount;

    const [transaction] = await this.prisma.$transaction([
      this.prisma.transaction.create({
        data: {
          tenantId,
          walletId,
          amount,
          currency: data.currency ?? wallet.currency,
          kind,
          reference: data.reference ?? null,
          status: data.status ?? "posted",
          metadata: {
            recordedBy: "api",
            settlement: "not_connected",
            ...(typeof data.metadata === "object" && data.metadata !== null
              ? (data.metadata as Record<string, unknown>)
              : {}),
          },
        },
      }),
      this.prisma.wallet.update({
        where: { id: wallet.id },
        data: { balance: { increment: delta } },
      }),
    ]);
    return transaction;
  }

  async getCreditScore(
    tenantId: string,
    user: AuthUser,
    farmerId?: string,
  ) {
    const privileged = ["admin", "lender", "insurer", "analyst"].includes(
      user.role,
    );
    const farmer = farmerId
      ? await this.prisma.farmer.findFirst({ where: { id: farmerId, tenantId } })
      : privileged
        ? await this.prisma.farmer.findFirst({ where: { tenantId } })
        : await this.prisma.farmer.findFirst({
            where: { tenantId, userId: user.id },
          });

    if (!farmer) {
      return {
        status: "insufficient_data" as const,
        answer:
          "No farmer profile is available for this request, so no credit indicator can be produced.",
        notLenderDecision: true,
      };
    }
    if (!privileged && farmer.userId !== user.id) {
      throw new NotFoundException("Farmer profile not found");
    }

    const [loans, policies] = await Promise.all([
      this.prisma.loanApplication.findMany({
        where: { tenantId, farmerId: farmer.id },
        take: 50,
      }),
      this.prisma.insurancePolicy.findMany({
        where: { tenantId, farmerId: farmer.id },
        take: 50,
      }),
    ]);
    const activeLoans = loans.filter((loan) =>
      ["approved", "active", "disbursed"].includes(loan.status),
    );
    const overdueLoans = loans.filter((loan) => loan.status === "overdue");
    const activePolicies = policies.filter((policy) =>
      ["active", "issued", "in_force"].includes(policy.status),
    );
    const score = Math.max(300, Math.min(850, farmer.creditScore));
    const advancedAssessment = await this.vision.creditAssessment(
      tenantId,
      user,
      farmer.id,
    );

    return {
      status: "indicative" as const,
      farmerId: farmer.id,
      score,
      band:
        score >= 750
          ? "strong"
          : score >= 650
            ? "fair"
            : score >= 550
              ? "developing"
              : "limited",
      generatedAt: new Date().toISOString(),
      model: {
        name: "stored-profile-score",
        version: "1.0.0",
        method:
          "Reads the score recorded on the farmer profile and summarises available record factors. It is not a trained credit model.",
        validated: false,
      },
      factors: [
        {
          factor: "Recorded profile score",
          value: score,
          direction: "base",
        },
        {
          factor: "Farm size",
          value: `${farmer.hectares} ha`,
          direction: farmer.hectares >= 2 ? "positive_context" : "limited_context",
        },
        {
          factor: "Active loan records",
          value: activeLoans.length,
          direction: activeLoans.length ? "review_needed" : "no_active_debt_recorded",
        },
        {
          factor: "Overdue loan records",
          value: overdueLoans.length,
          direction: overdueLoans.length ? "negative_context" : "none_recorded",
        },
        {
          factor: "Active insurance records",
          value: activePolicies.length,
          direction: activePolicies.length ? "risk_mitigation_context" : "none_recorded",
        },
      ],
      advancedAssessment,
      explanation:
        "This indicator summarises records held in ClimateOS. It does not use a validated repayment history, cash-flow model or bureau data.",
      notLenderDecision: true,
      purpose: "indicative_decision_support_only",
      humanReviewRequired: true,
      caveats: [
        "Not a lender decision, credit approval, or guarantee of repayment.",
        "Fairness and adverse-impact testing have not been completed.",
        "The farmer can request correction of any inaccurate recorded factor.",
      ],
    };
  }

  async getFinanceSummary(tenantId: string) {
    const [loans, policies, claims, wallets, transactions] = await Promise.all([
      this.prisma.loanApplication.findMany({ where: { tenantId }, take: 500 }),
      this.prisma.insurancePolicy.findMany({ where: { tenantId }, take: 500 }),
      this.prisma.insuranceClaim.findMany({ where: { tenantId }, take: 500 }),
      this.prisma.wallet.findMany({ where: { tenantId }, take: 200 }),
      this.prisma.transaction.findMany({ where: { tenantId }, take: 500 }),
    ]);
    return {
      generatedAt: new Date().toISOString(),
      loans: {
        total: loans.length,
        approved: loans.filter((loan) => loan.status === "approved").length,
        principalApproved: loans
          .filter((loan) => ["approved", "active", "disbursed"].includes(loan.status))
          .reduce((sum, loan) => sum + loan.principal, 0),
      },
      insurance: {
        policies: policies.length,
        active: policies.filter((policy) =>
          ["active", "issued", "in_force"].includes(policy.status),
        ).length,
        claims: claims.length,
      },
      wallets: {
        count: wallets.length,
        balance: wallets.reduce((sum, wallet) => sum + wallet.balance, 0),
        currency: wallets[0]?.currency ?? "KES",
      },
      transactions: {
        count: transactions.length,
        posted: transactions.filter((entry) => entry.status === "posted").length,
      },
      settlement: {
        payments: "simulated_or_not_connected",
        note:
          "Wallet balances are records in ClimateOS. M-Pesa settlement is not reconciled in this environment.",
      },
    };
  }
}
