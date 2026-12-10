import { Injectable, NotFoundException, ConflictException } from "@nestjs/common";
import * as bcrypt from "bcryptjs";
import { randomInt } from "node:crypto";
import { PrismaService } from "../prisma/prisma.service";
import { ROLE } from "../common/roles";
import { normalizePhone } from "../common/utils/phone";
import {
  ContactDto,
  DemoRequestDto,
  ProvisionUserDto,
} from "./dto/system.dto";

const PASSWORD_ALPHABET =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

/**
 * Temporary password for an operator-provisioned account. It always contains
 * an uppercase letter, a lowercase letter and a digit so it satisfies the same
 * policy as self-registration. The user must replace it on first sign-in.
 */
function generateTemporaryPassword(): string {
  const chars = ["A", "a", "7"];
  while (chars.length < 16) {
    chars.push(PASSWORD_ALPHABET[randomInt(PASSWORD_ALPHABET.length)]);
  }
  for (let index = chars.length - 1; index > 0; index -= 1) {
    const swap = randomInt(index + 1);
    [chars[index], chars[swap]] = [chars[swap], chars[index]];
  }
  return chars.join("");
}

@Injectable()
export class SystemService {
  constructor(private readonly prisma: PrismaService) {}

  createContact(dto: ContactDto) {
    return this.prisma.contactMessage.create({
      data: {
        name: dto.name,
        email: dto.email.toLowerCase(),
        phone: dto.phone ?? null,
        subject: dto.subject ?? "Website enquiry",
        message: dto.message,
      },
    });
  }

  createDemoRequest(dto: DemoRequestDto) {
    return this.prisma.demoRequest.create({
      data: {
        name: dto.name,
        email: dto.email.toLowerCase(),
        organization: dto.organization,
        role: dto.role ?? null,
        country: dto.country ?? "KE",
        message: dto.message ?? null,
      },
    });
  }

  recordEvent(
    name: string,
    properties: Record<string, unknown> | undefined,
    sessionId: string | undefined,
    context: { tenantId?: string; userId?: string },
  ) {
    return this.prisma.analyticsEvent.create({
      data: {
        name,
        properties: (properties ?? {}) as object,
        sessionId: sessionId ?? null,
        tenantId: context.tenantId ?? null,
        userId: context.userId ?? null,
      },
    });
  }

  recordConsent(
    dto: { kind: string; version?: string; granted: boolean },
    context: { tenantId?: string; userId?: string; ip?: string; userAgent?: string },
  ) {
    return this.prisma.consentRecord.create({
      data: {
        kind: dto.kind,
        version: dto.version ?? "1.0",
        granted: dto.granted,
        tenantId: context.tenantId ?? null,
        userId: context.userId ?? null,
        ip: context.ip ?? null,
        userAgent: context.userAgent ?? null,
      },
    });
  }

  async summary(tenantId: string) {
    const [
      farmers,
      farms,
      alerts,
      loans,
      policies,
      listings,
      notifications,
    ] = await Promise.all([
      this.prisma.farmer.count({ where: { tenantId } }),
      this.prisma.farm.count({ where: { tenantId } }),
      this.prisma.alerts.count({ where: { tenantId } }),
      this.prisma.loanApplication.count({ where: { tenantId } }),
      this.prisma.insurancePolicy.count({ where: { tenantId } }),
      this.prisma.marketListing.count({ where: { tenantId } }),
      this.prisma.notification.count({ where: { tenantId } }),
    ]);
    return {
      tenantId,
      farmers,
      farms,
      alerts,
      loans,
      policies,
      listings,
      notifications,
      generatedAt: new Date().toISOString(),
    };
  }

  async exportCsv(tenantId: string, entity: string): Promise<string> {
    const allowed: Record<string, () => Promise<Record<string, unknown>[]>> = {
      farmers: () =>
        this.prisma.farmer.findMany({ where: { tenantId }, take: 5000 }) as any,
      alerts: () =>
        this.prisma.alerts.findMany({ where: { tenantId }, take: 5000 }) as any,
      loans: () =>
        this.prisma.loanApplication.findMany({
          where: { tenantId },
          take: 5000,
        }) as any,
      listings: () =>
        this.prisma.marketListing.findMany({
          where: { tenantId },
          take: 5000,
        }) as any,
    };
    const loader = allowed[entity];
    if (!loader) throw new NotFoundException(`Unknown export entity: ${entity}`);
    const rows = await loader();
    if (rows.length === 0) return "id\n";
    const headers = Object.keys(rows[0]);
    const escape = (value: unknown) => {
      const text =
        value instanceof Date
          ? value.toISOString()
          : typeof value === "object" && value !== null
            ? JSON.stringify(value)
            : String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };
    return [
      headers.join(","),
      ...rows.map((row) => headers.map((header) => escape(row[header])).join(",")),
    ].join("\n");
  }

  auditLogs(tenantId: string) {
    return this.prisma.auditLog.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
  }

  /** Tenant-scoped pilot account list. Never returns password hashes. */
  listUsers(tenantId: string) {
    return this.prisma.user.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 200,
      select: {
        id: true,
        email: true,
        phone: true,
        fullName: true,
        role: true,
        status: true,
        mustChangePassword: true,
        lastLoginAt: true,
        createdAt: true,
      },
    });
  }

  /**
   * Creates a pilot account in the operator's tenant. This is the onboarding
   * path when SMS delivery is not yet contracted: the account is active
   * immediately, but every API route stays blocked until the user replaces
   * the temporary password.
   */
  async provisionUser(
    tenantId: string,
    organizationId: string | null,
    dto: ProvisionUserDto,
  ) {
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

    const temporaryPassword = generateTemporaryPassword();
    const passwordHash = await bcrypt.hash(temporaryPassword, 12);
    const country = dto.country ?? "KE";

    const user = await this.prisma.user.create({
      data: {
        tenantId,
        organizationId: organizationId ?? tenantId,
        email,
        phone,
        passwordHash,
        fullName: dto.fullName.trim(),
        role: dto.role,
        country,
        status: "active",
        language: "en",
        mustChangePassword: true,
        emailVerifiedAt: new Date(),
        phoneVerifiedAt: new Date(),
      },
    });

    if (dto.role === ROLE.FARMER) {
      await this.prisma.farmer.create({
        data: {
          tenantId,
          userId: user.id,
          name: dto.fullName.trim(),
          phone,
          county: dto.county ?? "Nairobi",
          country,
          hectares: dto.farmSizeHa ?? 1,
          primaryCrop: dto.crop ?? "Maize",
        },
      });
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        fullName: user.fullName,
        role: user.role,
        status: user.status,
        mustChangePassword: user.mustChangePassword,
      },
      temporaryPassword,
      message:
        "Account created. Share the temporary password privately; it must be changed at first sign-in.",
    };
  }

  /**
   * Machine-readable capability register used by the web status page and by
   * operators. It distinguishes live, simulated, manual and unavailable data
   * so a screen cannot silently pass off demo values as live evidence.
   */
  capabilities() {
    const env = process.env.NODE_ENV ?? "development";
    const weatherLive = true; // Open-Meteo requires no key; synthetic fallback on failure.
    const sms = Boolean(
      process.env.AFRICASTALKING_USERNAME && process.env.AFRICASTALKING_API_KEY,
    );
    const email = Boolean(process.env.RESEND_API_KEY);
    const ai = Boolean(process.env.OPENAI_API_KEY);
    const payments = Boolean(
      process.env.MPESA_CONSUMER_KEY &&
        process.env.MPESA_CONSUMER_SECRET &&
        process.env.MPESA_SHORTCODE &&
        process.env.MPESA_PASSKEY,
    );

    return {
      generatedAt: new Date().toISOString(),
      environment: env,
      integrationModes: {
        weather: {
          mode: weatherLive ? "live" : "unavailable",
          provider: process.env.OPENWEATHER_API_KEY ? "openweather" : "open-meteo",
          fallback: "synthetic",
          note:
            "Open-Meteo is called live; if the provider fails, the API returns a visibly labelled synthetic fallback.",
        },
        sms: {
          mode: sms ? "live" : "simulated",
          provider: sms ? "africastalking" : "console",
          note: sms
            ? "Messages are sent through Africa's Talking."
            : "Messages are stored and logged; no handset receives them.",
        },
        email: {
          mode: email ? "live" : "simulated",
          provider: email ? "resend" : "console",
        },
        payments: {
          mode: payments ? "live" : "simulated",
          provider: payments ? "mpesa" : "simulator",
          note: payments
            ? "M-Pesa STK push is configured."
            : "No money moves. Wallet transactions are tenant records only.",
        },
        ai: {
          mode: ai ? "external_llm" : "rules",
          provider: ai ? process.env.OPENAI_MODEL ?? "openai-compatible" : "climateos-rules-v1",
          note: ai
            ? "Guidance can use an external model; it is not independently validated."
            : "Guidance is rule-based and should be reviewed with an extension officer.",
        },
        seasonalOutlook: {
          mode: "live_archive_unvalidated",
          provider: "open-meteo-archive",
          note:
            "A 90-day empirical drought probability is computed from the historical archive plus the live 16-day forecast. It is not an official seasonal forecast or a validated model.",
        },
        satellite: {
          mode: "unavailable",
          note: "No satellite or Earth-observation feed is connected.",
        },
        iot: {
          mode: "unavailable",
          note: "No soil, weather-station or livestock sensor feed is connected.",
        },
        drone: {
          mode: "unavailable",
          note: "No drone imagery or flight operations are integrated.",
        },
        carbonRegistry: {
          mode: "manual",
          note:
            "Registry names and IDs can be recorded by an authorized verifier, but ClimateOS does not query a registry API.",
        },
        governmentData: {
          mode: "manual",
          note:
            "County and national planning figures are entered or imported by the tenant; they are not an official feed.",
        },
        marketPrices: {
          mode: "manual",
          note:
            "Prices are seller asking prices from listings in the workspace, not transaction prices.",
        },
        identityVerification: {
          mode: "unavailable",
          note: "National ID and business-registry verification are not connected.",
        },
      },
      outcomes: [
        {
          outcome: "Predict",
          status: "partial",
          available: [
            "Live weather forecast with source and timestamp",
            "Rule-based drought, flood, heat and crop-stress screening",
            "Stored prediction records with drivers and confidence",
            "90-day empirical drought probability from a real historical archive",
            "Weather-adjusted county food-security forecast when assessments exist",
          ],
          simulated: ["Synthetic weather fallback when the provider fails"],
          manual: ["County food-security and climate scores entered by the tenant"],
          unavailable: [
            "Independently validated hazard models",
            "Satellite biomass and soil-moisture feeds",
            "Disease-outbreak surveillance",
          ],
          evidence: "docs/claims-and-evidence.md#predict",
        },
        {
          outcome: "Protect",
          status: "partial",
          available: [
            "Location outlook with human-review trigger",
            "Alert records, acknowledgement field and delivery logs",
            "EN/Kiswahili weather guidance",
          ],
          simulated: ["SMS and email delivery when no provider key is configured"],
          manual: ["Alert issuing and acknowledgement by an operator"],
          unavailable: [
            "Official warning integration",
            "False-alarm and missed-event monitoring",
            "Community escalation and appeal workflow",
          ],
          evidence: "docs/claims-and-evidence.md#protect",
        },
        {
          outcome: "Finance",
          status: "partial",
          available: [
            "Loan, policy and claim record workflows",
            "Wallet and transaction ledger records",
            "Indicative credit indicator with an explicit not-a-lender-decision boundary",
            "Composite credit assessment with historical yield, water, climate and market factors when records exist",
            "Weather-trigger claim assessment for human review",
          ],
          simulated: ["M-Pesa STK push and wallet settlement"],
          manual: ["Partner approval, disbursement and claims decisions"],
          unavailable: [
            "Licensed lender or insurer underwriting",
            "Fairness and adverse-impact testing",
            "Reconciled payment settlement",
            "Satellite or assessor loss verification",
          ],
          evidence: "docs/claims-and-evidence.md#finance",
        },
        {
          outcome: "Restore",
          status: "partial",
          available: [
            "Project, tree and measurement records",
            "Internal MRV verification by an authorized verifier",
            "Credit lifecycle: verified MRV → registry registered → retired",
            "Investor impact totals computed from farms, harvests, water, trees and carbon records",
          ],
          simulated: [],
          manual: [
            "Measurement entry and independent verification",
            "Registry name and ID recording",
          ],
          unavailable: [
            "Registry API verification",
            "Independent third-party audit",
            "Automated remote sensing of restoration",
          ],
          evidence: "docs/claims-and-evidence.md#restore",
        },
        {
          outcome: "Prosper",
          status: "partial",
          available: [
            "Marketplace listings and buy orders",
            "Asking-price ranges and buyer summaries",
            "Asking-price trend and next-month direction when three months of history exist",
            "Contract and logistics record workflows",
          ],
          simulated: ["No payment or delivery settlement"],
          manual: ["Price, quantity, buyer and contract terms entered by users"],
          unavailable: [
            "Verified transaction prices",
            "Measured farmer income outcomes",
            "Guaranteed buyers or offtake",
          ],
          evidence: "docs/claims-and-evidence.md#prosper",
        },
      ],
      stakeholderAccess: [
        { role: "farmer", sees: "own farm, fields, advisories, loans, wallet, listings" },
        { role: "government", sees: "county and national planning records, aggregated outlook" },
        { role: "ngo", sees: "county planning and targeting records; farm read access without commercial use" },
        { role: "lender", sees: "loan applications, indicative credit indicator, county risk context" },
        { role: "insurer", sees: "policies, claims, purpose-limited drought screening" },
        { role: "carbon_buyer", sees: "only registered, issued or retired credits and marketplace listings" },
        { role: "agribusiness", sees: "listings, orders, logistics and carbon credits in registered status" },
        { role: "verifier", sees: "carbon projects, measurements and verification workflows" },
        { role: "admin", sees: "tenant operations, audit logs, exports and all module records" },
      ],
      claims: [
        {
          claim: "Predict climate and agricultural risks",
          status: "partial",
          verified: false,
          note: "Live weather, screening rules and a 90-day empirical outlook exist; validated hazard models do not.",
        },
        {
          claim: "Identify drought 90 days earlier",
          status: "available_unvalidated",
          verified: false,
          note: "Computed from the historical archive plus the 16-day forecast; skill beyond 16 days is low and no accuracy study exists.",
        },
        {
          claim: "Recommend sorghum instead of maize",
          status: "available_unvalidated",
          verified: false,
          note: "Transparent water-balance ranking exists; not reviewed by an agronomist or validated on trial plots.",
        },
        {
          claim: "Forecast next-month price direction",
          status: "available_unvalidated",
          verified: false,
          note: "Trend on asking prices, not transaction prices; returns insufficient_data when history is sparse.",
        },
        {
          claim: "Weather-verify an insurance claim trigger",
          status: "partial",
          verified: false,
          note: "Observed-window weather trigger exists for human review; satellite verification and settlement are not connected.",
        },
        {
          claim: "Protect people through actionable warnings",
          status: "partial",
          verified: false,
          note: "Alert records and delivery logs exist; official warning integration and outcome monitoring do not.",
        },
        {
          claim: "Finance resilience",
          status: "partial",
          verified: false,
          note: "Workflow records and a composite credit indicator exist; licensed decisions, fairness testing and settlement do not.",
        },
        {
          claim: "Restore ecosystems and generate verified credits",
          status: "partial",
          verified: false,
          note: "Internal MRV and registry recording exist; independent audit and registry API verification do not.",
        },
        {
          claim: "Improve farmer prosperity",
          status: "not_measured",
          verified: false,
          note: "No farmer income outcome study has been completed; impact totals are record counts, not causal evidence.",
        },
        {
          claim: "Measure investor impact from records",
          status: "measured_from_records",
          verified: false,
          note: "Farms, food, water, trees and carbon totals are computed only when the underlying records exist; no independent audit.",
        },
        {
          claim: "Serve 5 million farmers across 20 countries",
          status: "future_target",
          verified: false,
          note: "This is a target, not a current capability or count.",
        },
        {
          claim: "99.99% predictive accuracy",
          status: "not_an_approved_claim",
          verified: false,
          note: "No universal accuracy figure is claimed.",
        },
        {
          claim: "99.99% service availability",
          status: "not_verified",
          verified: false,
          note: "No production SLO evidence is attached.",
        },
      ],
      visionAlignment: {
        endpoint: "/api/vision/alignment",
        status: "not_fully_aligned",
        note:
          "Every closable function in the vision document is implemented as a transparent, unvalidated computation. Licensing, official feeds, satellite data, independent audit and scale remain external dependencies.",
      },
      honesty: {
        rule:
          "A capability is complete only when its acceptance evidence is produced and reviewed.",
        evidenceRegister: "docs/claims-and-evidence.md",
        acceptanceStandard: "CLIMATEOS_VISION_ACCEPTANCE.md",
      },
    };
  }
}
