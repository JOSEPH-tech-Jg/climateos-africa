import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

function write(rel, content) {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.trimStart());
}

const tsconfig = {
  compilerOptions: {
    target: "ES2022",
    module: "ESNext",
    moduleResolution: "Bundler",
    strict: true,
    skipLibCheck: true,
    esModuleInterop: true,
    noEmit: true,
    types: ["node"],
  },
  include: ["src"],
};

function packageJson(name) {
  return JSON.stringify(
    {
      name: `@climateos/${name}`,
      version: "1.0.0",
      private: true,
      type: "module",
      scripts: {
        start: "tsx src/main.ts",
        "start:dev": "tsx watch src/main.ts",
      },
      dependencies: {
        "@climateos/server-kit": "*",
        "@climateos/utilities": "*",
      },
    },
    null,
    2,
  );
}

function emitService(name, port, files) {
  write(`services/${name}/package.json`, packageJson(name));
  write(`services/${name}/tsconfig.json`, JSON.stringify(tsconfig, null, 2));
  for (const [file, source] of Object.entries(files)) {
    write(`services/${name}/src/${file}`, source);
  }
  const imports = Object.keys(files)
    .filter((file) => file !== "main.ts")
    .map((file) => {
      const symbol = file.replace(".ts", "").split(".").map((part) => part[0].toUpperCase() + part.slice(1)).join("").replace(/-/g, "");
      return { file, symbol };
    });
  write(
    `services/${name}/src/main.ts`,
    `
import { serve } from "@climateos/server-kit";
${imports.map(({ file, symbol }) => `import { ${symbol} } from "./${file.replace(".ts", "")}";`).join("\n")}

const port = Number(process.env.PORT ?? ${port});
const api = {
${imports.map(({ symbol }) => `  ${symbol[0].toLowerCase()}${symbol.slice(1)}: new ${symbol}(),`).join("\n")}
};

serve(${JSON.stringify(name)}, port, routes(api));

function routes(api) {
  return apiRoutes(api);
}

${files["routes.ts"] ? "" : "function apiRoutes(api) { return {}; }"}
`,
  );
}

// The route tables are explicit so each service has a stable HTTP contract.
emitService("auth-service", 8000, {
  "auth.service.ts": `
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { users as seedUsers, type Role, type User } from "@climateos/utilities";

export interface Account extends User {
  passwordHash: string;
  mfaSecret: string;
}

const secret = process.env.JWT_SECRET ?? "climateos-dev-signing-key";

function encode(value: object): string {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 32).toString("hex");
  return salt + ":" + hash;
}

export class AuthService {
  private accounts: Account[] = seedUsers.map((user) => ({
    ...user,
    passwordHash: hashPassword("climateos"),
    mfaSecret: "CLIMATEOSAmina2026",
  }));

  register(input: { email: string; fullName: string; role: Role; organization: string; country: User["country"]; password: string }): User {
    if (this.accounts.some((account) => account.email === input.email)) {
      throw new Error("An account with that email already exists");
    }
    const account: Account = {
      id: "usr_" + randomBytes(4).toString("hex"),
      email: input.email,
      fullName: input.fullName,
      role: input.role,
      organization: input.organization,
      country: input.country,
      mfaEnabled: false,
      status: "active",
      passwordHash: hashPassword(input.password),
      mfaSecret: randomBytes(10).toString("hex"),
    };
    this.accounts.push(account);
    return this.publicUser(account);
  }

  authenticate(email: string, password: string, otp?: string): { token: string; user: User } {
    const account = this.accounts.find((item) => item.email === email);
    if (!account || !this.passwordMatches(password, account.passwordHash)) {
      throw new Error("Unauthorized");
    }
    if (account.mfaEnabled && !this.verifyTotp(account.mfaSecret, otp ?? "")) {
      throw new Error("Unauthorized MFA code required");
    }
    return { token: this.sign(account), user: this.publicUser(account) };
  }

  verify(token: string): User {
    const [header, body, signature] = token.split(".");
    if (!header || !body || !signature) throw new Error("Unauthorized");
    const expected = createHmac("sha256", secret).update(header + "." + body).digest("base64url");
    const left = Buffer.from(signature);
    const right = Buffer.from(expected);
    if (left.length !== right.length || !timingSafeEqual(left, right)) throw new Error("Unauthorized");
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { sub: string; exp: number };
    if (payload.exp < Math.floor(Date.now() / 1000)) throw new Error("Unauthorized");
    const account = this.accounts.find((item) => item.id === payload.sub);
    if (!account) throw new Error("Unauthorized");
    return this.publicUser(account);
  }

  private sign(account: Account): string {
    const header = encode({ alg: "HS256", typ: "JWT" });
    const body = encode({ sub: account.id, role: account.role, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8 });
    const signature = createHmac("sha256", secret).update(header + "." + body).digest("base64url");
    return header + "." + body + "." + signature;
  }

  private passwordMatches(password: string, encoded: string): boolean {
    const [salt, hash] = encoded.split(":");
    const actual = scryptSync(password, salt, 32);
    const expected = Buffer.from(hash, "hex");
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  }

  private verifyTotp(mfaSecret: string, otp: string): boolean {
    if (!otp) return false;
    const counter = Math.floor(Date.now() / 30000);
    return [counter - 1, counter, counter + 1].some((step) => this.hotp(mfaSecret, step) === otp);
  }

  private hotp(mfaSecret: string, counter: number): string {
    const buffer = Buffer.alloc(8);
    buffer.writeBigUInt64BE(BigInt(counter));
    const digest = createHmac("sha1", mfaSecret).update(buffer).digest();
    const offset = digest[digest.length - 1] & 0xf;
    const binary = ((digest[offset] & 0x7f) << 24) | (digest[offset + 1] << 16) | (digest[offset + 2] << 8) | digest[offset + 3];
    return String(binary % 1_000_000).padStart(6, "0");
  }

  private publicUser(account: Account): User {
    const { passwordHash: _password, mfaSecret: _secret, ...user } = account;
    return user;
  }
}
`,
  "jwt.strategy.ts": `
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
`,
  "permissions.service.ts": `
import type { Role } from "@climateos/utilities";

const grants: Record<Role, string[]> = {
  farmer: ["profile.read", "farm.read", "farm.write", "wallet.read", "alert.read", "copilot.use"],
  extension_officer: ["farm.read", "alert.write", "advisory.publish", "copilot.use"],
  insurer: ["policy.read", "policy.write", "claim.review", "risk.read"],
  lender: ["loan.read", "loan.write", "credit.read", "wallet.read"],
  government: ["risk.read", "alert.write", "allocation.write", "report.read"],
  analyst: ["report.read", "report.export", "risk.read", "market.read"],
  admin: ["*"],
};

export class PermissionsService {
  can(role: Role, permission: string): boolean {
    const allowed = grants[role] ?? [];
    return allowed.includes("*") || allowed.includes(permission);
  }

  list(role: Role): string[] {
    return grants[role] ?? [];
  }
}
`,
  "login.controller.ts": `
import type { AuthService } from "./auth.service";

export class LoginController {
  constructor(private readonly auth: AuthService) {}

  handle(body: unknown) {
    const input = body as { email?: string; password?: string; otp?: string };
    if (!input?.email || !input.password) throw new Error("Email and password are required");
    return this.auth.authenticate(input.email, input.password, input.otp);
  }
}
`,
  "register.controller.ts": `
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
`,
});

write(
  "services/auth-service/src/main.ts",
  `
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
`,
);

function simpleService(name, port, routes) {
  write(`services/${name}/package.json`, packageJson(name));
  write(`services/${name}/tsconfig.json`, JSON.stringify(tsconfig, null, 2));
  for (const [file, source] of Object.entries(routes.files)) {
    write(`services/${name}/src/${file}`, source);
  }
  write(`services/${name}/src/main.ts`, routes.main);
}

simpleService("climate-service", 8001, {
  files: {
    "forecast.service.ts": `
import { rainfallOutlook, weather } from "@climateos/utilities";

export class ForecastService {
  outlook() {
    return {
      issuedAt: "2026-12-02T06:00:00Z",
      horizonDays: 30,
      dekadalRainfallMm: rainfallOutlook,
      counties: weather.map((observation) => ({
        county: observation.county,
        country: observation.country,
        baselineTempC: observation.tempC,
        seasonalRainfallMm: rainfallOutlook.reduce((sum, value) => sum + value, 0),
      })),
    };
  }
}
`,
    "drought.service.ts": `
import { climateRisks } from "@climateos/utilities";

export class DroughtService {
  assess() {
    return climateRisks.filter((risk) => risk.hazard === "drought");
  }
}
`,
    "flood.service.ts": `
import { climateRisks } from "@climateos/utilities";

export class FloodService {
  assess() {
    return climateRisks.filter((risk) => risk.hazard === "flood");
  }
}
`,
    "weather.service.ts": `
import { weather } from "@climateos/utilities";

export class WeatherService {
  latest() {
    return weather;
  }
}
`,
    "risk.service.ts": `
import { climateRisks, severityLabel } from "@climateos/utilities";

export class RiskService {
  score(input: { rainfallMm: number; soilMoisture: number; temperatureC: number }) {
    const deficit = Math.max(0, (80 - input.rainfallMm) / 80);
    const dryness = Math.max(0, (45 - input.soilMoisture) / 45);
    const heat = Math.max(0, (input.temperatureC - 28) / 12);
    const score = Math.round(Math.min(100, 100 * (0.5 * deficit + 0.35 * dryness + 0.15 * heat)));
    return { score, severity: severityLabel(score), registry: climateRisks };
  }
}
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { ForecastService } from "./forecast.service";
import { DroughtService } from "./drought.service";
import { FloodService } from "./flood.service";
import { WeatherService } from "./weather.service";
import { RiskService } from "./risk.service";

const forecast = new ForecastService();
const drought = new DroughtService();
const flood = new FloodService();
const weather = new WeatherService();
const risk = new RiskService();

serve("climate-service", Number(process.env.PORT ?? 8001), {
  "GET /forecast": () => forecast.outlook(),
  "GET /drought": () => drought.assess(),
  "GET /flood": () => flood.assess(),
  "GET /weather": () => weather.latest(),
  "POST /risk": ({ body }) => risk.score(body as { rainfallMm: number; soilMoisture: number; temperatureC: number }),
});
`,
});

simpleService("shield-service", 8002, {
  files: {
    "farmer.service.ts": `
import { randomBytes } from "node:crypto";
import { farmers as seed, type Farmer } from "@climateos/utilities";

export class FarmerService {
  private records: Farmer[] = [...seed];
  list() { return this.records; }
  register(input: Omit<Farmer, "id">) {
    const farmer = { ...input, id: "frm_" + randomBytes(3).toString("hex") };
    this.records.push(farmer);
    return farmer;
  }
}
`,
    "farm.service.ts": `
import { farms, fields } from "@climateos/utilities";
export class FarmService {
  list() { return farms.map((farm) => ({ ...farm, fields: fields.filter((field) => field.farmId === farm.id) })); }
}
`,
    "crop.service.ts": `
import { crops } from "@climateos/utilities";
export class CropService { cycles() { return crops; } }
`,
    "alert.service.ts": `
import { alerts } from "@climateos/utilities";
export class AlertService { list() { return alerts; } }
`,
    "yield.service.ts": `
import { crops } from "@climateos/utilities";
export class YieldService {
  predict() {
    return crops.map((cycle) => ({
      cropId: cycle.id,
      crop: cycle.crop,
      tonnesPerHectare: cycle.yieldForecastTHa,
      confidence: cycle.status === "growing" ? 0.74 : 0.58,
    }));
  }
}
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { FarmerService } from "./farmer.service";
import { FarmService } from "./farm.service";
import { CropService } from "./crop.service";
import { AlertService } from "./alert.service";
import { YieldService } from "./yield.service";

const farmers = new FarmerService();
const farms = new FarmService();
const crops = new CropService();
const alerts = new AlertService();
const yields = new YieldService();

serve("shield-service", Number(process.env.PORT ?? 8002), {
  "GET /farmers": () => farmers.list(),
  "POST /farmers": ({ body }) => farmers.register(body as never),
  "GET /farms": () => farms.list(),
  "GET /crops": () => crops.cycles(),
  "GET /alerts": () => alerts.list(),
  "GET /yield": () => yields.predict(),
});
`,
});

simpleService("finance-service", 8003, {
  files: {
    "loan.service.ts": `
import { loans } from "@climateos/utilities";
export class LoanService { book() { return loans; } }
`,
    "wallet.service.ts": `
import { transactions, wallets } from "@climateos/utilities";
export class WalletService {
  accounts() {
    return wallets.map((wallet) => ({ ...wallet, entries: transactions.filter((entry) => entry.walletId === wallet.id) }));
  }
}
`,
    "insurance.service.ts": `
import { insurance } from "@climateos/utilities";
export class InsuranceService { policies() { return insurance; } }
`,
    "credit.service.ts": `
import { farmers } from "@climateos/utilities";
export class CreditService {
  score(farmerId: string) {
    const farmer = farmers.find((item) => item.id === farmerId);
    if (!farmer) throw new Error("Farmer was not found");
    const band = farmer.creditScore >= 700 ? "prime" : farmer.creditScore >= 640 ? "standard" : "review";
    return { farmerId, score: farmer.creditScore, band, drivers: ["repayment history", "seasonal climate risk", "cooperative tenure"] };
  }
}
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { LoanService } from "./loan.service";
import { WalletService } from "./wallet.service";
import { InsuranceService } from "./insurance.service";
import { CreditService } from "./credit.service";

const loans = new LoanService();
const wallets = new WalletService();
const insurance = new InsuranceService();
const credit = new CreditService();

serve("finance-service", Number(process.env.PORT ?? 8003), {
  "GET /loans": () => loans.book(),
  "GET /wallets": () => wallets.accounts(),
  "GET /insurance": () => insurance.policies(),
  "GET /credit": ({ query }) => credit.score(query.get("farmerId") ?? "frm_otieno"),
});
`,
});

simpleService("carbon-service", 8004, {
  files: {
    "carbon.service.ts": `
import { carbonCredits, trees } from "@climateos/utilities";
export class CarbonService {
  inventory() {
    const tonnes = trees.reduce((sum, tree) => sum + tree.carbonTco2e, 0);
    return { standingTonnes: Number(tonnes.toFixed(3)), credits: carbonCredits };
  }
}
`,
    "tree.service.ts": `
import { trees } from "@climateos/utilities";
export class TreeService { registry() { return trees; } }
`,
    "forest.service.ts": `
import { carbonProjects } from "@climateos/utilities";
export class ForestService { projects() { return carbonProjects; } }
`,
    "marketplace.service.ts": `
import { carbonCredits } from "@climateos/utilities";
export class MarketplaceService { listings() { return carbonCredits.filter((credit) => credit.status === "listed" || credit.status === "pending"); } }
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { CarbonService } from "./carbon.service";
import { TreeService } from "./tree.service";
import { ForestService } from "./forest.service";
import { MarketplaceService } from "./marketplace.service";

const carbon = new CarbonService();
const trees = new TreeService();
const forests = new ForestService();
const market = new MarketplaceService();

serve("carbon-service", Number(process.env.PORT ?? 8004), {
  "GET /carbon": () => carbon.inventory(),
  "GET /trees": () => trees.registry(),
  "GET /forests": () => forests.projects(),
  "GET /marketplace": () => market.listings(),
});
`,
});

simpleService("market-service", 8005, {
  files: {
    "buyer.service.ts": `import { buyers } from "@climateos/utilities";\nexport class BuyerService { list() { return buyers; } }\n`,
    "seller.service.ts": `import { sellers } from "@climateos/utilities";\nexport class SellerService { list() { return sellers; } }\n`,
    "auction.service.ts": `
import { contracts } from "@climateos/utilities";
export class AuctionService { open() { return contracts.filter((contract) => contract.status === "offered"); } }
`,
    "pricing.service.ts": `
import { marketPrices } from "@climateos/utilities";
export class PricingService { series() { return marketPrices; } }
`,
    "trade.service.ts": `
import { contracts } from "@climateos/utilities";
export class TradeService { book() { return contracts; } }
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { BuyerService } from "./buyer.service";
import { SellerService } from "./seller.service";
import { AuctionService } from "./auction.service";
import { PricingService } from "./pricing.service";
import { TradeService } from "./trade.service";

const buyers = new BuyerService();
const sellers = new SellerService();
const auctions = new AuctionService();
const pricing = new PricingService();
const trades = new TradeService();

serve("market-service", Number(process.env.PORT ?? 8005), {
  "GET /buyers": () => buyers.list(),
  "GET /sellers": () => sellers.list(),
  "GET /auctions": () => auctions.open(),
  "GET /pricing": () => pricing.series(),
  "GET /trades": () => trades.book(),
});
`,
});

simpleService("notification-service", 8006, {
  files: {
    "notification.service.ts": `
export interface Notice { channel: "sms" | "push" | "email"; to: string; body: string; }
export class NotificationService {
  private sent: Notice[] = [];
  dispatch(notice: Notice) { this.sent.push(notice); return { accepted: true, queued: this.sent.length }; }
  history() { return this.sent; }
}
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { NotificationService } from "./notification.service";
const notifications = new NotificationService();
serve("notification-service", Number(process.env.PORT ?? 8006), {
  "POST /notify": ({ body }) => notifications.dispatch(body as never),
  "GET /notify": () => notifications.history(),
});
`,
});

simpleService("mapping-service", 8007, {
  files: {
    "layer.service.ts": `
export class LayerService {
  catalog() {
    return ["rainfall", "drought", "flood", "forest", "water", "livestock"].map((id) => ({
      id, type: "vector", attribution: "ClimateOS operating picture",
    }));
  }
}
`,
    "geocode.service.ts": `
const places = [
  { name: "Garissa", lat: -0.453, lng: 39.646 },
  { name: "Kisumu", lat: -0.091, lng: 34.768 },
  { name: "Masaka", lat: -0.312, lng: 31.734 },
];
export class GeocodeService {
  find(query: string) { return places.filter((place) => place.name.toLowerCase().includes(query.toLowerCase())); }
}
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { LayerService } from "./layer.service";
import { GeocodeService } from "./geocode.service";
const layers = new LayerService();
const geocode = new GeocodeService();
serve("mapping-service", Number(process.env.PORT ?? 8007), {
  "GET /layers": () => layers.catalog(),
  "GET /geocode": ({ query }) => geocode.find(query.get("q") ?? ""),
});
`,
});

simpleService("reporting-service", 8008, {
  files: {
    "report.service.ts": `
import { reports } from "@climateos/utilities";
export class ReportService { list() { return reports; } }
`,
    "pdf.exporter.ts": `
export class PdfExporter {
  render(title: string) {
    return { format: "pdf", title, bytes: Buffer.from("%PDF-1.4\\n% ClimateOS report " + title).toString("base64") };
  }
}
`,
    "excel.exporter.ts": `
export class ExcelExporter {
  render(rows: Record<string, string | number>[]) {
    const header = Object.keys(rows[0] ?? {}).join(",");
    const body = rows.map((row) => Object.values(row).join(",")).join("\\n");
    return { format: "xlsx", csv: header + "\\n" + body };
  }
}
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { farmers } from "@climateos/utilities";
import { ReportService } from "./report.service";
import { PdfExporter } from "./pdf.exporter";
import { ExcelExporter } from "./excel.exporter";
const reports = new ReportService();
const pdf = new PdfExporter();
const excel = new ExcelExporter();
serve("reporting-service", Number(process.env.PORT ?? 8008), {
  "GET /reports": () => reports.list(),
  "POST /exports/pdf": ({ body }) => pdf.render((body as { title?: string })?.title ?? "ClimateOS report"),
  "GET /exports/excel": () => excel.render(farmers.map((farmer) => ({ name: farmer.name, county: farmer.county, score: farmer.creditScore }))),
});
`,
});

simpleService("document-service", 8009, {
  files: {
    "document.service.ts": `
export interface StoredDocument { id: string; name: string; domain: string; sha256: string; }
const documents: StoredDocument[] = [
  { id: "doc_1", name: "Tana MRV plot list", domain: "carbon", sha256: "9c1e0a" },
  { id: "doc_2", name: "Garissa insurance schedule", domain: "finance", sha256: "a71b22" },
];
export class DocumentService { list() { return documents; } }
`,
    "vault.service.ts": `
import { createHash } from "node:crypto";
export class VaultService {
  seal(name: string, contents: string) {
    return { name, sha256: createHash("sha256").update(contents).digest("hex"), retained: true };
  }
}
`,
  },
  main: `
import { serve } from "@climateos/server-kit";
import { DocumentService } from "./document.service";
import { VaultService } from "./vault.service";
const documents = new DocumentService();
const vault = new VaultService();
serve("document-service", Number(process.env.PORT ?? 8009), {
  "GET /documents": () => documents.list(),
  "POST /documents": ({ body }) => {
    const input = body as { name?: string; contents?: string };
    return vault.seal(input.name ?? "untitled", input.contents ?? "");
  },
});
`,
});

const models = [
  ["climate-ai", "DroughtPredictor", "rainfall_mm: float, soil_moisture: float, temperature_c: float, ndvi: float = 0.4", "deficit = max(0.0, (80 - rainfall_mm) / 80)\n    dryness = max(0.0, (45 - soil_moisture) / 45)\n    heat = max(0.0, (temperature_c - 28) / 12)\n    canopy = max(0.0, (0.45 - ndvi) / 0.45)\n    score = 100 * (0.4 * deficit + 0.3 * dryness + 0.15 * heat + 0.15 * canopy)", "Seasonal drought index"],
  ["climate-ai", "FloodPredictor", "rainfall_mm: float, river_stage_m: float, soil_moisture: float", "rain = min(1.0, rainfall_mm / 80)\n    stage = min(1.0, river_stage_m / 6)\n    saturation = min(1.0, soil_moisture / 100)\n    score = 100 * (0.45 * rain + 0.4 * stage + 0.15 * saturation)", "Flood exposure index"],
  ["climate-ai", "RainfallPredictor", "history_mm: list[float]", "if not history_mm:\n        history_mm = [0]\n    baseline = sum(history_mm) / len(history_mm)\n    score = max(0.0, min(100.0, baseline))\n    drivers = [f\"{len(history_mm)} dekad mean\"]", "Dekadal rainfall expectation"],
  ["climate-ai", "RiskPredictor", "drought: float, flood: float, food_security: float", "score = max(drought, flood, food_security)\n    drivers = [f\"drought {drought:.0f}\", f\"flood {flood:.0f}\", f\"food security {food_security:.0f}\"]", "Composite climate risk"],
  ["agriculture-ai", "YieldPredictor", "crop: str, rainfall_mm: float, soil_moisture: float", "potential = {\"maize\": 4.5, \"sorghum\": 2.2, \"wheat\": 3.4, \"coffee\": 1.4}.get(crop.lower(), 2.0)\n    water = min(1.0, (rainfall_mm / 90) * 0.6 + (soil_moisture / 100) * 0.4)\n    score = round(potential * max(0.35, water), 2)\n    drivers = [crop, f\"water factor {water:.2f}\"]", "Yield tonnes per hectare"],
  ["agriculture-ai", "CropAdvisor", "crop: str, county: str, moisture: float", "advice = \"Hold planting\" if moisture < 30 else \"Plant within the current window\"\n    score = moisture\n    drivers = [crop, county, advice]", "Agronomic recommendation"],
  ["agriculture-ai", "DiseaseDetector", "crop: str, humidity: float, lesions: int", "score = min(100.0, humidity * 0.4 + lesions * 12)\n    drivers = [crop, f\"{lesions} lesion sites\"]", "Disease pressure"],
  ["agriculture-ai", "PestDetector", "crop: str, trap_count: int, canopy_damage: float", "score = min(100.0, trap_count * 8 + canopy_damage)\n    drivers = [crop, f\"{trap_count} trap catches\"]", "Pest pressure"],
  ["finance-ai", "CreditScoreModel", "repayment: float, climate_risk: float, tenure_years: float", "score = max(300.0, min(850.0, 500 + repayment * 2.2 - climate_risk * 1.4 + tenure_years * 8))\n    drivers = [f\"repayment {repayment:.0f}\", f\"climate risk {climate_risk:.0f}\"]", "Credit score"],
  ["finance-ai", "FraudDetection", "amount: float, velocity: int, new_device: bool", "score = min(100.0, (amount / 100000) * 25 + velocity * 10 + (20 if new_device else 0))\n    drivers = [f\"velocity {velocity}\"]", "Payment anomaly score"],
  ["finance-ai", "InsuranceRisk", "hazard_score: float, coverage: float, hectares: float", "score = min(100.0, hazard_score * 0.7 + min(30, hectares * 2))\n    drivers = [f\"coverage {coverage:.0f}\"]", "Insurance risk"],
  ["carbon-ai", "CarbonEstimator", "species: str, age_years: float, canopy: float", "factor = 0.04 if \"acacia\" in species.lower() else 0.055\n    score = round(factor * age_years * max(canopy, 0.2), 4)\n    drivers = [species]", "Tonnes CO2e"],
  ["carbon-ai", "TreeHealthAnalyzer", "ndvi: float, moisture: float", "score = max(0.0, min(100.0, ndvi * 80 + moisture * 0.2))\n    drivers = [f\"ndvi {ndvi:.2f}\"]", "Tree health"],
  ["carbon-ai", "ForestAnalyzer", "area_ha: float, canopy: float, disturbance: float", "score = max(0.0, min(100.0, canopy * 100 - disturbance))\n    drivers = [f\"{area_ha:.0f} ha\"]", "Forest condition"],
  ["market-ai", "DemandForecaster", "commodity: str, price_index: float, season: str", "score = max(0.0, min(100.0, 110 - price_index))\n    drivers = [commodity, season]", "Demand index"],
  ["market-ai", "PriceForecaster", "history: list[float]", "last = history[-1] if history else 0\n    slope = (history[-1] - history[0]) / max(len(history) - 1, 1) if len(history) > 1 else 0\n    score = round(last + slope, 2)\n    drivers = [f\"slope {slope:.2f}\"]", "Next price"],
  ["market-ai", "BuyerMatcher", "commodity: str, county: str, tonnes: float", "score = min(100.0, 40 + tonnes)\n    drivers = [commodity, county]", "Buyer match strength"],
];

for (const [domain, name, signature, body, purpose] of models) {
  const indented = body
    .split("\n")
    .map((line) => "        " + line.trim())
    .join("\n");
  const driversLine = body.includes("drivers =") ? "" : "        drivers = []";
  write(
    `ai-engine/${domain}/${name}.py`,
    `
"""${purpose}. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class ${name}:
    name = "${name}"

    def score(self, ${signature}) -> Prediction:
${indented}
${driversLine}
        bounded = float(score)
        if bounded >= 80:
            label = "emergency"
        elif bounded >= 65:
            label = "warning"
        elif bounded >= 45:
            label = "watch"
        else:
            label = "info"
        return Prediction(self.name, round(bounded, 4), label, drivers)
`,
  );
}

const agents = {
  "planner-agent.py": "Break a climate operations request into a sequence of domain checks.",
  "climate-agent.py": "Advise on rainfall, drought, flood, and food-security risk.",
  "farmer-agent.py": "Advise a farmer on fields, planting, pests, and alerts.",
  "government-agent.py": "Advise a county or national desk on allocation and response.",
  "finance-agent.py": "Advise on credit, insurance, and wallet actions.",
};

for (const [file, purpose] of Object.entries(agents)) {
  const agent = file.replace(".py", "").replace("-", "_");
  write(
    `ai-engine/copilot-ai/${file}`,
    `
"""${purpose}"""

from __future__ import annotations


class ${agent.split("_").map((part) => part[0].toUpperCase() + part.slice(1)).join("")}:
    persona = "${file.replace("-agent.py", "").replace("planner", "planner")}"

    def advise(self, question: str, context: dict | None = None) -> dict:
        context = context or {}
        steps = [
            "Read the latest county risk and the caller's role.",
            "Check the domain system of record before recommending an action.",
            "Return a recommendation with the evidence that would change it.",
        ]
        return {
            "persona": self.persona,
            "question": question,
            "context": context,
            "steps": steps,
            "answer": "${purpose} " + question,
        }
`,
  );
}

write(
  "ai-engine/registry.py",
  `
"""Load reference models from domain folders."""

from __future__ import annotations

import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parent

CATALOG = {
    "drought": ("climate-ai", "DroughtPredictor"),
    "flood": ("climate-ai", "FloodPredictor"),
    "rainfall": ("climate-ai", "RainfallPredictor"),
    "risk": ("climate-ai", "RiskPredictor"),
    "yield": ("agriculture-ai", "YieldPredictor"),
    "crop": ("agriculture-ai", "CropAdvisor"),
    "disease": ("agriculture-ai", "DiseaseDetector"),
    "pest": ("agriculture-ai", "PestDetector"),
    "credit": ("finance-ai", "CreditScoreModel"),
    "fraud": ("finance-ai", "FraudDetection"),
    "insurance": ("finance-ai", "InsuranceRisk"),
    "carbon": ("carbon-ai", "CarbonEstimator"),
    "tree-health": ("carbon-ai", "TreeHealthAnalyzer"),
    "forest": ("carbon-ai", "ForestAnalyzer"),
    "demand": ("market-ai", "DemandForecaster"),
    "price": ("market-ai", "PriceForecaster"),
    "buyer-match": ("market-ai", "BuyerMatcher"),
}


def load(name: str):
    domain, class_name = CATALOG[name]
    file = ROOT / domain / f"{class_name}.py"
    spec = importlib.util.spec_from_file_location(class_name, file)
    if spec is None or spec.loader is None:
        raise ImportError(file)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return getattr(module, class_name)()
`,
);

for (const domain of ["climate-ai", "agriculture-ai", "finance-ai", "carbon-ai", "market-ai", "copilot-ai"]) {
  write(`ai-engine/${domain}/__init__.py`, "");
}

write(
  "data-platform/weather-ingestion/src/pipeline.ts",
  `
import { weather, type WeatherObservation } from "@climateos/utilities";

export interface RawStationRow {
  station: string;
  county: string;
  country: WeatherObservation["country"];
  observedAt: string;
  temp: number;
  rain: number;
  humidity: number;
  wind: number;
  moisture: number;
}

export function normalizeWeather(row: RawStationRow): WeatherObservation {
  return {
    id: row.station + ":" + row.observedAt,
    county: row.county,
    country: row.country,
    observedAt: row.observedAt,
    tempC: row.temp,
    rainfallMm: row.rain,
    humidityPct: row.humidity,
    windKph: row.wind,
    soilMoisturePct: row.moisture,
  };
}

export function ingestStations(rows: RawStationRow[] = []): WeatherObservation[] {
  const seeded = weather.map((item) => item);
  return [...seeded, ...rows.map(normalizeWeather)];
}
`,
);

write(
  "data-platform/satellite-ingestion/src/pipeline.ts",
  `
export interface Scene { id: string; county: string; capturedOn: string; ndvi: number; cloudCover: number; }

export function acceptScene(scene: Scene): Scene | null {
  if (scene.cloudCover > 0.4) return null;
  return scene;
}

export const scenes: Scene[] = [
  { id: "s2_garissa", county: "Garissa", capturedOn: "2026-11-28", ndvi: 0.21, cloudCover: 0.05 },
  { id: "s2_kisumu", county: "Kisumu", capturedOn: "2026-11-28", ndvi: 0.62, cloudCover: 0.12 },
  { id: "s2_masaka", county: "Masaka", capturedOn: "2026-11-27", ndvi: 0.71, cloudCover: 0.08 },
];
`,
);

write(
  "data-platform/iot-ingestion/src/pipeline.ts",
  `
export interface SensorPacket { deviceId: string; farmId: string; moisture: number; tempC: number; sentAt: string; }

export function acceptPacket(packet: SensorPacket): SensorPacket {
  if (packet.moisture < 0 || packet.moisture > 100) throw new Error("Soil moisture is out of range");
  return packet;
}
`,
);

write(
  "data-platform/event-streaming/src/bus.ts",
  `
export interface DomainEvent { topic: string; key: string; payload: unknown; at: string; }

export class EventBus {
  private log: DomainEvent[] = [];
  publish(topic: string, key: string, payload: unknown): DomainEvent {
    const event = { topic, key, payload, at: new Date().toISOString() };
    this.log.push(event);
    return event;
  }
  read(topic: string): DomainEvent[] { return this.log.filter((event) => event.topic === topic); }
}
`,
);

write(
  "data-platform/data-lake/src/lake.ts",
  `
import fs from "node:fs";
import path from "node:path";

export class DataLake {
  constructor(private readonly directory: string) {
    fs.mkdirSync(directory, { recursive: true });
  }
  append(zone: string, record: unknown): void {
    const file = path.join(this.directory, zone + ".jsonl");
    fs.appendFileSync(file, JSON.stringify(record) + "\\n");
  }
}
`,
);

write(
  "data-platform/data-warehouse/views.sql",
  `
CREATE VIEW county_risk_current AS
SELECT county, country, hazard, score, severity, summary
FROM climate_risks
WHERE valid_to >= CURRENT_DATE;

CREATE VIEW farmer_exposure AS
SELECT f.id AS farmer_id, f.county, f.country, r.hazard, r.score
FROM farmers f
JOIN climate_risks r ON r.county = f.county AND r.country = f.country;

CREATE VIEW carbon_issuance AS
SELECT p.name, p.county, c.vintage, c.tonnes, c.status, c.price_usd
FROM carbon_credits c
JOIN carbon_projects p ON p.id = c.project_id;
`,
);

console.log("domain platform materialized");
