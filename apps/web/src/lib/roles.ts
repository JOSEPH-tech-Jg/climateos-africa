/**
 * Role-aware navigation for the web app.
 *
 * The demo tenant seeds one account per stakeholder role. Nothing here grants
 * access on its own — the API still enforces permissions. These helpers only
 * make the interface easier to navigate: where to land after sign-in, and
 * which modules are most relevant to the signed-in role.
 */

export type RoleKey =
  | "farmer"
  | "admin"
  | "government"
  | "ngo"
  | "lender"
  | "insurer"
  | "carbon_buyer"
  | "agribusiness"
  | "verifier";

export interface RoleLink {
  label: string;
  href: string;
  hint: string;
}

export interface DemoAccount {
  id: string;
  label: string;
  role: RoleKey;
  email: string;
  password: string;
  summary: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: "farmer",
    label: "Farmer",
    role: "farmer",
    email: "farmer@climateos.africa",
    password: "DemoFarmer2026!",
    summary: "Weather, crop advice, finance and buyers",
  },
  {
    id: "admin",
    label: "Admin",
    role: "admin",
    email: "admin@climateos.africa",
    password: "AdminDemo2026!",
    summary: "Tenant summary, audit trail and CSV export",
  },
  {
    id: "county",
    label: "County",
    role: "government",
    email: "county@climateos.africa",
    password: "CountyDemo2026!",
    summary: "County climate score, maps and alerts",
  },
  {
    id: "ngo",
    label: "NGO",
    role: "ngo",
    email: "ngo@climateos.africa",
    password: "NgoDemo2026!",
    summary: "Cooperatives, community programmes and learning",
  },
  {
    id: "lender",
    label: "Lender",
    role: "lender",
    email: "lender@climateos.africa",
    password: "LenderDemo2026!",
    summary: "Loans, credit scores and portfolio records",
  },
  {
    id: "insurer",
    label: "Insurer",
    role: "insurer",
    email: "insurer@climateos.africa",
    password: "InsurerDemo2026!",
    summary: "Policies, claims and weather triggers",
  },
  {
    id: "carbon",
    label: "Carbon buyer",
    role: "carbon_buyer",
    email: "carbon@climateos.africa",
    password: "CarbonDemo2026!",
    summary: "Projects, credits and verification status",
  },
  {
    id: "agri",
    label: "Agribusiness",
    role: "agribusiness",
    email: "agri@climateos.africa",
    password: "AgriDemo2026!",
    summary: "Marketplace, pricing, contracts and logistics",
  },
  {
    id: "verifier",
    label: "Carbon verifier",
    role: "verifier",
    email: "verifier@climateos.africa",
    password: "VerifierDemo2026!",
    summary: "Verification queue, forest registry and evidence",
  },
];

const ROLE_LABELS: Record<string, string> = {
  farmer: "Farmer",
  admin: "Administrator",
  government: "County government",
  ngo: "NGO / programme",
  lender: "Lender",
  insurer: "Insurer",
  carbon_buyer: "Carbon buyer",
  agribusiness: "Agribusiness",
  verifier: "Carbon verifier",
  analyst: "Analyst",
  operator: "Operator",
};

export function roleLabel(role?: string | null): string {
  if (!role) return "Guest";
  return ROLE_LABELS[role] ?? role.replace(/_/g, " ");
}

const ROLE_HOME: Record<string, string> = {
  farmer: "/",
  admin: "/admin",
  government: "/climategov",
  ngo: "/climatecommunity",
  lender: "/climatefinance",
  insurer: "/climateinsurance",
  carbon_buyer: "/climatecarbon",
  agribusiness: "/climatemarket",
  verifier: "/climatecarbon/verification",
  analyst: "/climatepulse/dashboard",
  operator: "/admin",
};

export function roleHome(role?: string | null): string {
  if (!role) return "/";
  return ROLE_HOME[role] ?? "/";
}

const DEFAULT_LINKS: RoleLink[] = [
  { label: "Live weather", href: "/climatepulse", hint: "Rain, temperature and soil moisture" },
  { label: "Crop advice", href: "/climateshield", hint: "Plot and crop guidance" },
  { label: "Finance", href: "/climatefinance", hint: "Loans, wallet and credit score" },
  { label: "Market", href: "/climatemarket", hint: "Buyers, prices and contracts" },
];

const ROLE_LINKS: Record<string, RoleLink[]> = {
  farmer: DEFAULT_LINKS,
  admin: [
    { label: "Admin console", href: "/admin", hint: "Summary, audit trail and exports" },
    { label: "Capability status", href: "/status", hint: "What is live, simulated or unavailable" },
    { label: "ClimatePulse", href: "/climatepulse", hint: "Weather and county alerts" },
    { label: "ClimateFinance", href: "/climatefinance", hint: "Loan and policy records" },
  ],
  government: [
    { label: "ClimateGov", href: "/climategov", hint: "County climate score and command view" },
    { label: "Pulse maps", href: "/climatepulse/maps", hint: "Spatial view of county risk" },
    { label: "Pulse forecast", href: "/climatepulse/forecast", hint: "Seasonal outlook and advisories" },
    { label: "Capability status", href: "/status", hint: "Evidence for every claim" },
  ],
  ngo: [
    { label: "ClimateCommunity", href: "/climatecommunity", hint: "Cooperatives and learning" },
    { label: "ClimateShield", href: "/climateshield", hint: "Farmer plots and advice" },
    { label: "Pulse alerts", href: "/climatepulse", hint: "Early warnings for members" },
    { label: "Capability status", href: "/status", hint: "What the programme can rely on" },
  ],
  lender: [
    { label: "Loans", href: "/climatefinance/loans", hint: "Applications and terms" },
    { label: "Credit score", href: "/climatefinance/credit-score", hint: "Climate-aware scoring inputs" },
    { label: "Transactions", href: "/climatefinance/transactions", hint: "Repayments and disbursements" },
    { label: "Capability status", href: "/status", hint: "Which signals are verified" },
  ],
  insurer: [
    { label: "ClimateInsurance", href: "/climateinsurance", hint: "Crop policies and cover" },
    { label: "Insurance records", href: "/climatefinance/insurance", hint: "Policy and claim records" },
    { label: "Pulse forecast", href: "/climatepulse/forecast", hint: "Rainfall and drought triggers" },
    { label: "Capability status", href: "/status", hint: "Trigger data provenance" },
  ],
  carbon_buyer: [
    { label: "Carbon market", href: "/climatecarbon/carbon-market", hint: "Listed credits and prices" },
    { label: "Carbon projects", href: "/climatecarbon/carbon-projects", hint: "Project pipeline and status" },
    { label: "Verification", href: "/climatecarbon/verification", hint: "Evidence before credits trade" },
    { label: "Capability status", href: "/status", hint: "What is verifiable today" },
  ],
  agribusiness: [
    { label: "Marketplace", href: "/climatemarket/marketplace", hint: "Live listings" },
    { label: "Pricing", href: "/climatemarket/pricing", hint: "Asking prices and signals" },
    { label: "Contracts", href: "/climatemarket/contracts", hint: "Forward agreements" },
    { label: "Logistics", href: "/climatemarket/logistics", hint: "Truck bookings and cold chain" },
  ],
  verifier: [
    { label: "Verification queue", href: "/climatecarbon/verification", hint: "Projects waiting for evidence" },
    { label: "Forest registry", href: "/climatecarbon/forest-registry", hint: "Registered plots and IDs" },
    { label: "Carbon projects", href: "/climatecarbon/carbon-projects", hint: "Project records" },
    { label: "Capability status", href: "/status", hint: "Evidence register" },
  ],
  analyst: [
    { label: "Pulse dashboard", href: "/climatepulse/dashboard", hint: "Operational metrics" },
    { label: "Pulse reports", href: "/climatepulse/reports", hint: "Generated reports" },
    { label: "Capability status", href: "/status", hint: "Live, simulated, manual, unavailable" },
    { label: "Admin console", href: "/admin", hint: "Tenant summary and audit" },
  ],
};

export function roleLinks(role?: string | null): RoleLink[] {
  if (!role) return DEFAULT_LINKS;
  return ROLE_LINKS[role] ?? DEFAULT_LINKS;
}

/* -------------------------------------------------------------------------
 * Write permissions (mirrors backend/src/common/roles.ts).
 * The API remains the source of truth; this only avoids showing actions that
 * will always return "Forbidden resource" for the signed-in role.
 * ---------------------------------------------------------------------- */

const ALL_ROLES = [
  "farmer",
  "admin",
  "government",
  "analyst",
  "lender",
  "insurer",
  "ngo",
  "carbon_buyer",
  "agribusiness",
  "verifier",
];

const WRITE_RULES: Array<{ pattern: RegExp; roles: string[] }> = [
  { pattern: /^\/climatepulse\/alerts/, roles: ["admin", "government", "analyst", "ngo", "insurer"] },
  { pattern: /^\/climatepulse\/observations/, roles: ["admin", "analyst", "government"] },
  { pattern: /^\/climatepulse\/predictions/, roles: ["admin", "analyst"] },
  { pattern: /^\/climateshield\/(farms|fields|advisories)/, roles: ["farmer", "admin", "analyst"] },
  { pattern: /^\/climateshield\//, roles: ["admin", "analyst"] },
  { pattern: /^\/climatefinance\/loans/, roles: ["farmer", "admin", "lender"] },
  { pattern: /^\/climatefinance\/policies/, roles: ["farmer", "admin", "lender", "insurer"] },
  { pattern: /^\/climatefinance\/transactions/, roles: ["farmer", "admin", "lender", "agribusiness"] },
  { pattern: /^\/climatefinance\/wallets/, roles: ["farmer", "admin", "lender"] },
  { pattern: /^\/climatefinance\//, roles: ["farmer", "admin", "lender", "insurer", "analyst"] },
  {
    pattern: /^\/climatecarbon\/(projects|measurements|credits)/,
    roles: ["farmer", "admin", "ngo", "agribusiness", "verifier"],
  },
  { pattern: /^\/climatecarbon\/trees/, roles: ["farmer", "admin", "ngo", "agribusiness"] },
  { pattern: /^\/climatecarbon\//, roles: ["admin", "verifier"] },
  { pattern: /^\/climatemarket\/listings/, roles: ["farmer", "admin", "agribusiness"] },
  { pattern: /^\/climatemarket\/orders/, roles: ["farmer", "admin", "agribusiness", "carbon_buyer"] },
  { pattern: /^\/climatemarket\//, roles: ["admin"] },
  {
    pattern: /^\/climatelivestock\//,
    roles: ["farmer", "admin", "analyst", "ngo", "agribusiness", "lender", "insurer"],
  },
  { pattern: /^\/climateinsurance\//, roles: ["farmer", "admin", "lender", "insurer", "analyst"] },
  {
    pattern: /^\/climatelogistics\//,
    roles: ["farmer", "admin", "analyst", "ngo", "agribusiness", "lender"],
  },
  {
    pattern: /^\/climatewater\//,
    roles: ["farmer", "admin", "government", "analyst", "ngo", "lender", "insurer"],
  },
  { pattern: /^\/climategov\//, roles: ["admin", "government", "analyst", "ngo"] },
  { pattern: /^\/climatecommunity\//, roles: ALL_ROLES },
];

export function canWriteEndpoint(role: string | null | undefined, endpoint: string): boolean {
  if (!role) return false;
  const rule = WRITE_RULES.find((entry) => entry.pattern.test(endpoint));
  if (!rule) return false;
  return rule.roles.includes(role);
}

const MODULE_ENDPOINTS: Record<string, string> = {
  climatepulse: "/climatepulse/alerts",
  climateshield: "/climateshield/farms",
  climatefinance: "/climatefinance/loans",
  climatecarbon: "/climatecarbon/projects",
  climatemarket: "/climatemarket/listings",
  climatelivestock: "/climatelivestock/animals",
  climateinsurance: "/climateinsurance/crop-policies",
  climatelogistics: "/climatelogistics/truck-bookings",
  climatewater: "/climatewater/risk-analyses",
  climategov: "/climategov/climate-score",
  climatecommunity: "/climatecommunity/cooperatives",
};

export function canWriteModule(role: string | null | undefined, moduleKey: string): boolean {
  const endpoint = MODULE_ENDPOINTS[moduleKey];
  if (!endpoint) return false;
  return canWriteEndpoint(role, endpoint);
}

