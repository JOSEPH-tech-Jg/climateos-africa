export type CountryCode = "KE" | "UG" | "TZ" | "RW" | "ET";

export type Role =
  | "farmer"
  | "extension_officer"
  | "insurer"
  | "lender"
  | "government"
  | "analyst"
  | "admin";

export type Severity = "info" | "watch" | "warning" | "emergency";

export type LoanStatus = "draft" | "review" | "approved" | "active" | "repaid" | "rejected";

export type PolicyStatus = "quoted" | "active" | "claim_open" | "settled" | "expired";

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  organization: string;
  country: CountryCode;
  mfaEnabled: boolean;
  status: "active" | "invited" | "suspended";
}

export interface Farmer {
  id: string;
  userId: string;
  name: string;
  nationalId: string;
  phone: string;
  county: string;
  country: CountryCode;
  cooperative: string;
  hectares: number;
  primaryCrop: string;
  creditScore: number;
}

export interface Farm {
  id: string;
  farmerId: string;
  name: string;
  county: string;
  country: CountryCode;
  areaHa: number;
  lat: number;
  lng: number;
}

export interface Field {
  id: string;
  farmId: string;
  name: string;
  crop: string;
  areaHa: number;
  soilType: string;
  plantingWindow: string;
}

export interface CropCycle {
  id: string;
  fieldId: string;
  crop: string;
  variety: string;
  plantedOn: string;
  expectedHarvest: string;
  yieldForecastTHa: number;
  status: "planned" | "planted" | "growing" | "harvest";
}

export interface LivestockHolding {
  id: string;
  farmId: string;
  species: string;
  breed: string;
  count: number;
  healthStatus: "stable" | "watch" | "treatment";
}

export interface WeatherObservation {
  id: string;
  county: string;
  country: CountryCode;
  observedAt: string;
  tempC: number;
  rainfallMm: number;
  humidityPct: number;
  windKph: number;
  soilMoisturePct: number;
}

export interface ClimateRisk {
  id: string;
  county: string;
  country: CountryCode;
  hazard: "drought" | "flood" | "heat" | "food_security";
  score: number;
  severity: Severity;
  summary: string;
}

export interface Alert {
  id: string;
  farmerId: string | null;
  county: string;
  kind: string;
  severity: Severity;
  message: string;
  issuedAt: string;
}

export interface Loan {
  id: string;
  farmerId: string;
  principal: number;
  currency: "KES" | "UGX" | "TZS" | "RWF" | "ETB";
  purpose: string;
  status: LoanStatus;
  issuedAt: string;
}

export interface InsurancePolicy {
  id: string;
  farmerId: string;
  product: string;
  premium: number;
  coverage: number;
  currency: Loan["currency"];
  status: PolicyStatus;
  season: string;
}

export interface Wallet {
  id: string;
  farmerId: string;
  currency: Loan["currency"];
  balance: number;
}

export interface Transaction {
  id: string;
  walletId: string;
  amount: number;
  currency: Loan["currency"];
  kind: "credit" | "debit";
  reference: string;
  createdAt: string;
}

export interface CarbonProject {
  id: string;
  name: string;
  county: string;
  country: CountryCode;
  methodology: string;
  status: "design" | "verification" | "issued";
  areaHa: number;
}

export interface TreeRecord {
  id: string;
  projectId: string;
  species: string;
  lat: number;
  lng: number;
  plantedOn: string;
  health: "good" | "stressed" | "dead";
  carbonTco2e: number;
}

export interface CarbonCredit {
  id: string;
  projectId: string;
  vintage: number;
  tonnes: number;
  status: "pending" | "issued" | "retired" | "listed";
  priceUsd: number;
}

export interface Buyer {
  id: string;
  name: string;
  country: CountryCode;
  category: string;
}

export interface Seller {
  id: string;
  farmerId: string;
  name: string;
  county: string;
}

export interface Market {
  id: string;
  name: string;
  county: string;
  commodity: string;
}

export interface Contract {
  id: string;
  buyerId: string;
  sellerId: string;
  commodity: string;
  quantityTonnes: number;
  pricePerTonne: number;
  currency: Loan["currency"];
  status: "offered" | "signed" | "in_delivery" | "settled";
}

export interface Warehouse {
  id: string;
  name: string;
  county: string;
  capacityTonnes: number;
  occupiedTonnes: number;
}

export interface Vehicle {
  id: string;
  plate: string;
  kind: string;
  warehouseId: string;
  status: "available" | "en_route" | "maintenance";
}

export interface ReportRecord {
  id: string;
  domain: string;
  title: string;
  format: "pdf" | "xlsx" | "csv";
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  entity: string;
  entityId: string;
  at: string;
}

export interface Prediction {
  model: string;
  score: number;
  label: string;
  drivers: string[];
}
