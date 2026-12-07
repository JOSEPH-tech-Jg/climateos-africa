import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { ContactDto, DemoRequestDto } from "./dto/system.dto";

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
          ],
          simulated: ["M-Pesa STK push and wallet settlement"],
          manual: ["Partner approval, disbursement and claims decisions"],
          unavailable: [
            "Licensed lender or insurer underwriting",
            "Fairness and adverse-impact testing",
            "Reconciled payment settlement",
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
          note: "Live weather and screening rules exist; validated hazard models do not.",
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
          note: "Workflow records exist; licensed decisions, fairness testing and settlement do not.",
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
          note: "No farmer income outcome measurement has been completed.",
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
      honesty: {
        rule:
          "A capability is complete only when its acceptance evidence is produced and reviewed.",
        evidenceRegister: "docs/claims-and-evidence.md",
        acceptanceStandard: "CLIMATEOS_VISION_ACCEPTANCE.md",
      },
    };
  }
}
