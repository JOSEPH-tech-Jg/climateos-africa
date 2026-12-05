import type {
  Alert,
  AuditLog,
  Buyer,
  CarbonCredit,
  CarbonProject,
  ClimateRisk,
  Contract,
  CropCycle,
  Farmer,
  Farm,
  Field,
  InsurancePolicy,
  LivestockHolding,
  Loan,
  Market,
  ReportRecord,
  Seller,
  Transaction,
  TreeRecord,
  User,
  Vehicle,
  Wallet,
  Warehouse,
  WeatherObservation,
} from "./types";

export const users: User[] = [
  { id: "usr_amina", email: "amina.hassan@farmers.climateos.africa", fullName: "Amina Hassan", role: "farmer", organization: "Garissa Pastoral Cooperative", country: "KE", mfaEnabled: true, status: "active" },
  { id: "usr_otieno", email: "otieno.juma@farmers.climateos.africa", fullName: "Otieno Juma", role: "farmer", organization: "Kisumu Grain Collective", country: "KE", mfaEnabled: false, status: "active" },
  { id: "usr_nakato", email: "nakato.sarah@farmers.climateos.africa", fullName: "Sarah Nakato", role: "farmer", organization: "Masaka Coffee Growers", country: "UG", mfaEnabled: true, status: "active" },
  { id: "usr_bekele", email: "bekele.tadesse@farmers.climateos.africa", fullName: "Bekele Tadesse", role: "farmer", organization: "Oromia Wheat Union", country: "ET", mfaEnabled: false, status: "active" },
  { id: "usr_uwase", email: "uwase.claire@farmers.climateos.africa", fullName: "Claire Uwase", role: "farmer", organization: "Nyagatare Maize Coop", country: "RW", mfaEnabled: true, status: "active" },
  { id: "usr_mwanza", email: "joseph.mwanza@farmers.climateos.africa", fullName: "Joseph Mwanza", role: "farmer", organization: "Dodoma Sorghum Group", country: "TZ", mfaEnabled: false, status: "active" },
  { id: "usr_wambui", email: "grace.wambui@met.climateos.africa", fullName: "Grace Wambui", role: "government", organization: "National Climate Desk", country: "KE", mfaEnabled: true, status: "active" },
  { id: "usr_analyst", email: "leila.okello@analytics.climateos.africa", fullName: "Leila Okello", role: "analyst", organization: "ClimateOS Analytics", country: "KE", mfaEnabled: true, status: "active" },
];

export const farmers: Farmer[] = [
  { id: "frm_amina", userId: "usr_amina", name: "Amina Hassan", nationalId: "KE-392110", phone: "+254711000214", county: "Garissa", country: "KE", cooperative: "Garissa Pastoral Cooperative", hectares: 6.4, primaryCrop: "Sorghum", creditScore: 642 },
  { id: "frm_otieno", userId: "usr_otieno", name: "Otieno Juma", nationalId: "KE-228441", phone: "+254722118903", county: "Kisumu", country: "KE", cooperative: "Kisumu Grain Collective", hectares: 3.1, primaryCrop: "Maize", creditScore: 710 },
  { id: "frm_nakato", userId: "usr_nakato", name: "Sarah Nakato", nationalId: "UG-104482", phone: "+256701442190", county: "Masaka", country: "UG", cooperative: "Masaka Coffee Growers", hectares: 2.2, primaryCrop: "Coffee", creditScore: 688 },
  { id: "frm_bekele", userId: "usr_bekele", name: "Bekele Tadesse", nationalId: "ET-883120", phone: "+251911220184", county: "East Shewa", country: "ET", cooperative: "Oromia Wheat Union", hectares: 8.5, primaryCrop: "Wheat", creditScore: 601 },
  { id: "frm_uwase", userId: "usr_uwase", name: "Claire Uwase", nationalId: "RW-552190", phone: "+250788210443", county: "Nyagatare", country: "RW", cooperative: "Nyagatare Maize Coop", hectares: 1.8, primaryCrop: "Maize", creditScore: 734 },
  { id: "frm_mwanza", userId: "usr_mwanza", name: "Joseph Mwanza", nationalId: "TZ-771203", phone: "+255754118220", county: "Dodoma", country: "TZ", cooperative: "Dodoma Sorghum Group", hectares: 5.0, primaryCrop: "Sorghum", creditScore: 655 },
];

export const farms: Farm[] = [
  { id: "farm_garissa_1", farmerId: "frm_amina", name: "Tana Edge Farm", county: "Garissa", country: "KE", areaHa: 6.4, lat: -0.453, lng: 39.646 },
  { id: "farm_kisumu_1", farmerId: "frm_otieno", name: "Nyando Block", county: "Kisumu", country: "KE", areaHa: 3.1, lat: -0.091, lng: 34.768 },
  { id: "farm_masaka_1", farmerId: "frm_nakato", name: "Bukoto Coffee", county: "Masaka", country: "UG", areaHa: 2.2, lat: -0.312, lng: 31.734 },
  { id: "farm_shewa_1", farmerId: "frm_bekele", name: "Modjo Wheat", county: "East Shewa", country: "ET", areaHa: 8.5, lat: 8.54, lng: 39.27 },
  { id: "farm_nyagatare_1", farmerId: "frm_uwase", name: "Kagitumba Plot", county: "Nyagatare", country: "RW", areaHa: 1.8, lat: -1.3, lng: 30.32 },
  { id: "farm_dodoma_1", farmerId: "frm_mwanza", name: "Bahi Dryland", county: "Dodoma", country: "TZ", areaHa: 5.0, lat: -6.17, lng: 35.74 },
];

export const fields: Field[] = [
  { id: "fld_1", farmId: "farm_garissa_1", name: "North basin", crop: "Sorghum", areaHa: 3.2, soilType: "Sandy loam", plantingWindow: "Oct – Nov" },
  { id: "fld_2", farmId: "farm_garissa_1", name: "River strip", crop: "Cowpea", areaHa: 1.4, soilType: "Alluvial", plantingWindow: "Nov – Dec" },
  { id: "fld_3", farmId: "farm_kisumu_1", name: "Lower terrace", crop: "Maize", areaHa: 2.0, soilType: "Clay loam", plantingWindow: "Mar – Apr" },
  { id: "fld_4", farmId: "farm_masaka_1", name: "Shade block", crop: "Coffee", areaHa: 2.2, soilType: "Volcanic loam", plantingWindow: "Established" },
  { id: "fld_5", farmId: "farm_shewa_1", name: "East ridge", crop: "Wheat", areaHa: 5.5, soilType: "Vertisol", plantingWindow: "Jun – Jul" },
  { id: "fld_6", farmId: "farm_dodoma_1", name: "Homestead field", crop: "Sorghum", areaHa: 4.0, soilType: "Sandy clay", plantingWindow: "Dec – Jan" },
];

export const crops: CropCycle[] = [
  { id: "crp_1", fieldId: "fld_1", crop: "Sorghum", variety: "Gadam", plantedOn: "2026-10-18", expectedHarvest: "2027-02-12", yieldForecastTHa: 1.4, status: "planted" },
  { id: "crp_2", fieldId: "fld_3", crop: "Maize", variety: "H614", plantedOn: "2026-03-22", expectedHarvest: "2026-08-02", yieldForecastTHa: 3.6, status: "growing" },
  { id: "crp_3", fieldId: "fld_4", crop: "Coffee", variety: "Ruiru 11", plantedOn: "2022-04-11", expectedHarvest: "2026-11-20", yieldForecastTHa: 1.1, status: "growing" },
  { id: "crp_4", fieldId: "fld_5", crop: "Wheat", variety: "Kekeba", plantedOn: "2026-06-28", expectedHarvest: "2026-10-30", yieldForecastTHa: 2.8, status: "growing" },
];

export const livestock: LivestockHolding[] = [
  { id: "liv_1", farmId: "farm_garissa_1", species: "Goat", breed: "Galla", count: 42, healthStatus: "watch" },
  { id: "liv_2", farmId: "farm_garissa_1", species: "Camel", breed: "Somali", count: 8, healthStatus: "stable" },
  { id: "liv_3", farmId: "farm_nyagatare_1", species: "Cattle", breed: "Ankole", count: 14, healthStatus: "stable" },
];

export const weather: WeatherObservation[] = [
  { id: "wx_1", county: "Garissa", country: "KE", observedAt: "2026-12-02T06:00:00Z", tempC: 34, rainfallMm: 0, humidityPct: 38, windKph: 18, soilMoisturePct: 22 },
  { id: "wx_2", county: "Kisumu", country: "KE", observedAt: "2026-12-02T06:00:00Z", tempC: 27, rainfallMm: 12, humidityPct: 74, windKph: 9, soilMoisturePct: 61 },
  { id: "wx_3", county: "Tana River", country: "KE", observedAt: "2026-12-02T06:00:00Z", tempC: 31, rainfallMm: 46, humidityPct: 81, windKph: 14, soilMoisturePct: 78 },
  { id: "wx_4", county: "Masaka", country: "UG", observedAt: "2026-12-02T06:00:00Z", tempC: 24, rainfallMm: 8, humidityPct: 77, windKph: 7, soilMoisturePct: 58 },
  { id: "wx_5", county: "East Shewa", country: "ET", observedAt: "2026-12-02T06:00:00Z", tempC: 22, rainfallMm: 2, humidityPct: 41, windKph: 16, soilMoisturePct: 33 },
  { id: "wx_6", county: "Nyagatare", country: "RW", observedAt: "2026-12-02T06:00:00Z", tempC: 25, rainfallMm: 6, humidityPct: 69, windKph: 8, soilMoisturePct: 54 },
  { id: "wx_7", county: "Dodoma", country: "TZ", observedAt: "2026-12-02T06:00:00Z", tempC: 29, rainfallMm: 1, humidityPct: 44, windKph: 13, soilMoisturePct: 28 },
];

export const climateRisks: ClimateRisk[] = [
  { id: "risk_1", county: "Garissa", country: "KE", hazard: "drought", score: 86, severity: "emergency", summary: "Three consecutive dry dekads and pasture deficit." },
  { id: "risk_2", county: "Tana River", country: "KE", hazard: "flood", score: 78, severity: "warning", summary: "River stage above seasonal alert threshold." },
  { id: "risk_3", county: "Turkana", country: "KE", hazard: "food_security", score: 81, severity: "emergency", summary: "Stressed livestock terms of trade and low milk availability." },
  { id: "risk_4", county: "Kisumu", country: "KE", hazard: "flood", score: 54, severity: "watch", summary: "Localized inundation on the lower Nyando." },
  { id: "risk_5", county: "East Shewa", country: "ET", hazard: "drought", score: 63, severity: "warning", summary: "Belg rainfall running below the 10-year median." },
  { id: "risk_6", county: "Dodoma", country: "TZ", hazard: "drought", score: 71, severity: "warning", summary: "Soil moisture insufficient for late sorghum planting." },
  { id: "risk_7", county: "Masaka", country: "UG", hazard: "heat", score: 34, severity: "info", summary: "Coffee flowering conditions remain favorable." },
  { id: "risk_8", county: "Nyagatare", country: "RW", hazard: "food_security", score: 29, severity: "info", summary: "Maize crop condition is near normal." },
];

export const alerts: Alert[] = [
  { id: "al_1", farmerId: "frm_amina", county: "Garissa", kind: "Drought watch", severity: "emergency", message: "Delay expansion planting. Prioritize water points and fodder reserves.", issuedAt: "2026-12-02T04:10:00Z" },
  { id: "al_2", farmerId: null, county: "Tana River", kind: "Flood warning", severity: "warning", message: "Move stored grain off the floodplain within 24 hours.", issuedAt: "2026-12-01T18:40:00Z" },
  { id: "al_3", farmerId: "frm_otieno", county: "Kisumu", kind: "Fall armyworm", severity: "watch", message: "Scout maize at knee height. Threshold exceeded on two sample stations.", issuedAt: "2026-12-01T09:15:00Z" },
  { id: "al_4", farmerId: "frm_bekele", county: "East Shewa", kind: "Planting window", severity: "info", message: "Wheat moisture is adequate on the east ridge for the next five days.", issuedAt: "2026-11-30T07:00:00Z" },
];

export const loans: Loan[] = [
  { id: "ln_1", farmerId: "frm_otieno", principal: 85000, currency: "KES", purpose: "Certified seed and fertilizer", status: "active", issuedAt: "2026-03-02" },
  { id: "ln_2", farmerId: "frm_amina", principal: 42000, currency: "KES", purpose: "Fodder and veterinary inputs", status: "review", issuedAt: "2026-11-20" },
  { id: "ln_3", farmerId: "frm_nakato", principal: 3200000, currency: "UGX", purpose: "Pulping equipment", status: "approved", issuedAt: "2026-09-14" },
  { id: "ln_4", farmerId: "frm_uwase", principal: 480000, currency: "RWF", purpose: "Seasonal labor", status: "repaid", issuedAt: "2026-01-11" },
];

export const insurance: InsurancePolicy[] = [
  { id: "pol_1", farmerId: "frm_otieno", product: "Area-yield maize", premium: 6400, coverage: 120000, currency: "KES", status: "active", season: "2026 long rains" },
  { id: "pol_2", farmerId: "frm_amina", product: "Index drought livestock", premium: 9100, coverage: 180000, currency: "KES", status: "active", season: "2026/27" },
  { id: "pol_3", farmerId: "frm_bekele", product: "Weather-index wheat", premium: 4800, coverage: 96000, currency: "ETB", status: "quoted", season: "2026 meher" },
];

export const wallets: Wallet[] = [
  { id: "wal_amina", farmerId: "frm_amina", currency: "KES", balance: 18640 },
  { id: "wal_otieno", farmerId: "frm_otieno", currency: "KES", balance: 54210 },
  { id: "wal_nakato", farmerId: "frm_nakato", currency: "UGX", balance: 1450000 },
  { id: "wal_uwase", farmerId: "frm_uwase", currency: "RWF", balance: 226000 },
];

export const transactions: Transaction[] = [
  { id: "tx_1", walletId: "wal_otieno", amount: 85000, currency: "KES", kind: "credit", reference: "Loan disbursement ln_1", createdAt: "2026-03-02" },
  { id: "tx_2", walletId: "wal_otieno", amount: 27600, currency: "KES", kind: "debit", reference: "Seed supplier — Kisumu Grain", createdAt: "2026-03-06" },
  { id: "tx_3", walletId: "wal_amina", amount: 12000, currency: "KES", kind: "credit", reference: "Cooperative milk payment", createdAt: "2026-11-28" },
  { id: "tx_4", walletId: "wal_nakato", amount: 640000, currency: "UGX", kind: "credit", reference: "Cherry delivery — week 46", createdAt: "2026-11-18" },
];

export const carbonProjects: CarbonProject[] = [
  { id: "prj_1", name: "Tana Riparian Restoration", county: "Tana River", country: "KE", methodology: "ARR smallholder mosaic", status: "verification", areaHa: 1240 },
  { id: "prj_2", name: "Masaka Shade Canopy", county: "Masaka", country: "UG", methodology: "Agroforestry coffee", status: "issued", areaHa: 860 },
  { id: "prj_3", name: "Nyagatare Woodlots", county: "Nyagatare", country: "RW", methodology: "Community woodlot", status: "design", areaHa: 410 },
];

export const trees: TreeRecord[] = [
  { id: "tree_1", projectId: "prj_1", species: "Faidherbia albida", lat: -1.42, lng: 40.03, plantedOn: "2025-11-02", health: "good", carbonTco2e: 0.041 },
  { id: "tree_2", projectId: "prj_1", species: "Acacia tortilis", lat: -1.44, lng: 40.08, plantedOn: "2025-11-04", health: "stressed", carbonTco2e: 0.027 },
  { id: "tree_3", projectId: "prj_2", species: "Grevillea robusta", lat: -0.33, lng: 31.71, plantedOn: "2024-05-19", health: "good", carbonTco2e: 0.088 },
  { id: "tree_4", projectId: "prj_3", species: "Grevillea robusta", lat: -1.29, lng: 30.33, plantedOn: "2026-01-09", health: "good", carbonTco2e: 0.012 },
];

export const carbonCredits: CarbonCredit[] = [
  { id: "cc_1", projectId: "prj_2", vintage: 2025, tonnes: 4200, status: "listed", priceUsd: 14 },
  { id: "cc_2", projectId: "prj_2", vintage: 2024, tonnes: 1800, status: "retired", priceUsd: 12 },
  { id: "cc_3", projectId: "prj_1", vintage: 2026, tonnes: 2600, status: "pending", priceUsd: 11 },
];

export const buyers: Buyer[] = [
  { id: "buy_1", name: "Rift Valley Millers", country: "KE", category: "Processor" },
  { id: "buy_2", name: "Lake Victoria Foods", country: "UG", category: "Exporter" },
  { id: "buy_3", name: "Kigali Grain Desk", country: "RW", category: "Wholesaler" },
];

export const sellers: Seller[] = farmers.map((farmer) => ({
  id: `sel_${farmer.id}`,
  farmerId: farmer.id,
  name: farmer.name,
  county: farmer.county,
}));

export const markets: Market[] = [
  { id: "mkt_1", name: "Kisumu wholesale", county: "Kisumu", commodity: "Maize" },
  { id: "mkt_2", name: "Garissa livestock", county: "Garissa", commodity: "Goat" },
  { id: "mkt_3", name: "Masaka cherry", county: "Masaka", commodity: "Coffee" },
  { id: "mkt_4", name: "Dodoma grain", county: "Dodoma", commodity: "Sorghum" },
];

export const contracts: Contract[] = [
  { id: "con_1", buyerId: "buy_1", sellerId: "sel_frm_otieno", commodity: "Maize", quantityTonnes: 12, pricePerTonne: 38500, currency: "KES", status: "signed" },
  { id: "con_2", buyerId: "buy_2", sellerId: "sel_frm_nakato", commodity: "Coffee parchment", quantityTonnes: 1.6, pricePerTonne: 8200000, currency: "UGX", status: "in_delivery" },
  { id: "con_3", buyerId: "buy_3", sellerId: "sel_frm_uwase", commodity: "Maize", quantityTonnes: 6, pricePerTonne: 420000, currency: "RWF", status: "offered" },
];

export const warehouses: Warehouse[] = [
  { id: "wh_1", name: "Kisumu bonded store", county: "Kisumu", capacityTonnes: 2400, occupiedTonnes: 1680 },
  { id: "wh_2", name: "Dodoma collection point", county: "Dodoma", capacityTonnes: 900, occupiedTonnes: 310 },
];

export const vehicles: Vehicle[] = [
  { id: "veh_1", plate: "KDA 441T", kind: "10t flatbed", warehouseId: "wh_1", status: "en_route" },
  { id: "veh_2", plate: "T 442 DDM", kind: "5t covered", warehouseId: "wh_2", status: "available" },
];

export const reports: ReportRecord[] = [
  { id: "rpt_1", domain: "climate", title: "December food-security bulletin", format: "pdf", createdAt: "2026-12-01" },
  { id: "rpt_2", domain: "finance", title: "Active seasonal loan book", format: "xlsx", createdAt: "2026-11-28" },
  { id: "rpt_3", domain: "carbon", title: "MRV batch — Tana riparian", format: "csv", createdAt: "2026-11-22" },
];

export const auditLogs: AuditLog[] = [
  { id: "aud_1", actorId: "usr_wambui", action: "publish_alert", entity: "alerts", entityId: "al_2", at: "2026-12-01T18:41:00Z" },
  { id: "aud_2", actorId: "usr_analyst", action: "export_report", entity: "reports", entityId: "rpt_1", at: "2026-12-01T20:05:00Z" },
];

export const rainfallOutlook = [18, 22, 9, 6, 4, 11, 28, 36, 24, 14, 8, 5];

export const marketPrices = {
  maize: [32, 34, 33, 36, 39, 38, 41, 40, 37, 38, 42, 44],
  sorghum: [28, 29, 30, 30, 33, 35, 34, 36, 38, 37, 39, 41],
  coffee: [70, 72, 74, 73, 76, 80, 79, 83, 85, 84, 86, 88],
};

export function farmerById(id: string): Farmer | undefined {
  return farmers.find((farmer) => farmer.id === id);
}
