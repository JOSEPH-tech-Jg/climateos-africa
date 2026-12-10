/**
 * Idempotent demo seed. Run with `npm run db:seed`.
 *
 * Demo accounts (change immediately outside local development):
 *   farmer@climateos.africa    / DemoFarmer2026!
 *   admin@climateos.africa     / AdminDemo2026!
 *   county@climateos.africa    / CountyDemo2026!
 *   ngo@climateos.africa       / NgoDemo2026!
 *   lender@climateos.africa    / LenderDemo2026!
 *   insurer@climateos.africa   / InsurerDemo2026!
 *   carbon@climateos.africa    / CarbonDemo2026!
 *   agri@climateos.africa      / AgriDemo2026!
 *   verifier@climateos.africa  / VerifierDemo2026!
 *
 * All demo accounts share one sandbox tenant so the role workflows can be
 * explored together. Production partners must be separate tenants with
 * explicit data-sharing agreements and consent.
 */
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const TENANT = "org_demo_ke";
const COUNTRY = "KE";

/**
 * This seed creates accounts with passwords documented in the repository.
 * It must never run on a real deployment. A pilot provisions real accounts
 * through `POST /api/auth/register` instead.
 */
if (
  process.env.NODE_ENV === "production" &&
  process.env.ALLOW_DEMO_SEED !== "true"
) {
  console.error(
    [
      "Refusing to seed demo accounts in production.",
      "The demo seed creates accounts with publicly documented passwords.",
      "Set ALLOW_DEMO_SEED=true only for a disposable demo environment.",
      "For a pilot, register real accounts instead.",
    ].join("\n"),
  );
  process.exit(1);
}

async function main() {
  const passwordHash = await bcrypt.hash("DemoFarmer2026!", 12);
  const adminHash = await bcrypt.hash("AdminDemo2026!", 12);
  const countyHash = await bcrypt.hash("CountyDemo2026!", 12);
  const ngoHash = await bcrypt.hash("NgoDemo2026!", 12);
  const lenderHash = await bcrypt.hash("LenderDemo2026!", 12);
  const insurerHash = await bcrypt.hash("InsurerDemo2026!", 12);
  const carbonHash = await bcrypt.hash("CarbonDemo2026!", 12);
  const agriHash = await bcrypt.hash("AgriDemo2026!", 12);
  const verifierHash = await bcrypt.hash("VerifierDemo2026!", 12);

  await prisma.organization.upsert({
    where: { id: TENANT },
    update: {},
    create: {
      id: TENANT,
      name: "Nakuru Smallholder Cooperative",
      kind: "cooperative",
      country: COUNTRY,
    },
  });

  const farmerUser = await prisma.user.upsert({
    where: { email: "farmer@climateos.africa" },
    update: {},
    create: {
      id: "user_demo_farmer",
      tenantId: TENANT,
      organizationId: TENANT,
      email: "farmer@climateos.africa",
      phone: "+254712345678",
      passwordHash,
      fullName: "Wanjiku Kamau",
      role: "farmer",
      country: COUNTRY,
      status: "active",
      language: "en",
      emailVerifiedAt: new Date(),
      phoneVerifiedAt: new Date(),
    },
  });

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@climateos.africa" },
    update: {},
    create: {
      id: "user_demo_admin",
      tenantId: TENANT,
      organizationId: TENANT,
      email: "admin@climateos.africa",
      phone: "+254700000001",
      passwordHash: adminHash,
      fullName: "Amina Hassan",
      role: "admin",
      country: COUNTRY,
      status: "active",
      emailVerifiedAt: new Date(),
      phoneVerifiedAt: new Date(),
    },
  });

  const countyUser = await prisma.user.upsert({
    where: { email: "county@climateos.africa" },
    update: {},
    create: {
      id: "user_demo_county",
      tenantId: TENANT,
      organizationId: TENANT,
      email: "county@climateos.africa",
      phone: "+254700000002",
      passwordHash: countyHash,
      fullName: "Nakuru County Climate Office",
      role: "government",
      country: COUNTRY,
      status: "active",
      emailVerifiedAt: new Date(),
      phoneVerifiedAt: new Date(),
    },
  });

  const partnerAccounts = [
    {
      id: "user_demo_ngo",
      email: "ngo@climateos.africa",
      phone: "+254700000003",
      passwordHash: ngoHash,
      fullName: "Tumaini Relief NGO",
      role: "ngo",
    },
    {
      id: "user_demo_lender",
      email: "lender@climateos.africa",
      phone: "+254700000004",
      passwordHash: lenderHash,
      fullName: "Kilimo Credit Bank",
      role: "lender",
    },
    {
      id: "user_demo_insurer",
      email: "insurer@climateos.africa",
      phone: "+254700000005",
      passwordHash: insurerHash,
      fullName: "Bima Ya Mkulima Insurance",
      role: "insurer",
    },
    {
      id: "user_demo_carbon",
      email: "carbon@climateos.africa",
      phone: "+254700000006",
      passwordHash: carbonHash,
      fullName: "Africa Carbon Buyers",
      role: "carbon_buyer",
    },
    {
      id: "user_demo_agri",
      email: "agri@climateos.africa",
      phone: "+254700000007",
      passwordHash: agriHash,
      fullName: "East Africa Processors",
      role: "agribusiness",
    },
    {
      id: "user_demo_verifier",
      email: "verifier@climateos.africa",
      phone: "+254700000008",
      passwordHash: verifierHash,
      fullName: "Independent Carbon Verifier",
      role: "verifier",
    },
  ] as const;

  for (const account of partnerAccounts) {
    await prisma.user.upsert({
      where: { email: account.email },
      update: {},
      create: {
        id: account.id,
        tenantId: TENANT,
        organizationId: TENANT,
        email: account.email,
        phone: account.phone,
        passwordHash: account.passwordHash,
        fullName: account.fullName,
        role: account.role,
        country: COUNTRY,
        status: "active",
        language: "en",
        emailVerifiedAt: new Date(),
        phoneVerifiedAt: new Date(),
      },
    });
  }

  const farmer = await prisma.farmer.upsert({
    where: { id: "farmer_demo_wanjiku" },
    update: {},
    create: {
      id: "farmer_demo_wanjiku",
      tenantId: TENANT,
      userId: farmerUser.id,
      name: "Wanjiku Kamau",
      phone: "+254712345678",
      county: "Nakuru",
      country: COUNTRY,
      cooperative: "Nakuru Smallholder Cooperative",
      hectares: 4.2,
      primaryCrop: "Maize",
      creditScore: 712,
    },
  });

  await prisma.farm.upsert({
    where: { id: "farm_demo_wanjiku" },
    update: {},
    create: {
      id: "farm_demo_wanjiku",
      tenantId: TENANT,
      farmerId: farmer.id,
      name: "Wanjiku's plot",
      county: "Nakuru",
      country: COUNTRY,
      areaHa: 4.2,
      lat: -0.3031,
      lng: 36.08,
    },
  });

  await prisma.field.upsert({
    where: { id: "field_demo_maize" },
    update: {},
    create: {
      id: "field_demo_maize",
      tenantId: TENANT,
      farmId: "farm_demo_wanjiku",
      name: "North maize field",
      crop: "Maize",
      areaHa: 2.4,
      soilType: "loam",
      plantingWindow: "first week after long rains",
    },
  });

  const countyScores = [
    { county: "Nakuru", climate: 72, foodRisk: 35, resilience: 68 },
    { county: "Turkana", climate: 38, foodRisk: 82, resilience: 31 },
    { county: "Kisumu", climate: 61, foodRisk: 58, resilience: 55 },
    { county: "Machakos", climate: 55, foodRisk: 64, resilience: 48 },
    { county: "Meru", climate: 68, foodRisk: 44, resilience: 62 },
    { county: "Uasin Gishu", climate: 74, foodRisk: 30, resilience: 71 },
    { county: "Tana River", climate: 42, foodRisk: 76, resilience: 35 },
    { county: "Nairobi", climate: 70, foodRisk: 28, resilience: 66 },
  ];
  for (const [index, row] of countyScores.entries()) {
    await prisma.countyClimateScore.upsert({
      where: { id: `county_climate_demo_${index}` },
      update: {},
      create: {
        id: `county_climate_demo_${index}`,
        tenantId: TENANT,
        county: row.county,
        score: row.climate,
        metadata: {
          source: "seed planning record",
          higherIsBetter: true,
          reviewed: false,
          note: "Demonstration record. Replace with an approved county assessment.",
        },
      },
    });
    await prisma.countyFoodSecurityScore.upsert({
      where: { id: `county_food_demo_${index}` },
      update: {},
      create: {
        id: `county_food_demo_${index}`,
        tenantId: TENANT,
        county: row.county,
        score: row.foodRisk,
        metadata: {
          source: "seed planning record",
          higherIsMoreRisk: true,
          drivers:
            row.foodRisk >= 70
              ? ["Below-normal rainfall", "Limited water access"]
              : ["Seasonal monitoring"],
          reviewed: false,
          note: "Demonstration record. Requires authority review before use.",
        },
      },
    });
    await prisma.countyResilienceScore.upsert({
      where: { id: `county_resilience_demo_${index}` },
      update: {},
      create: {
        id: `county_resilience_demo_${index}`,
        tenantId: TENANT,
        county: row.county,
        score: row.resilience,
      },
    });
  }

  await prisma.wallet.upsert({
    where: { id: "wallet_demo_wanjiku" },
    update: {},
    create: {
      id: "wallet_demo_wanjiku",
      tenantId: TENANT,
      farmerId: farmer.id,
      currency: "KES",
      balance: 17500,
    },
  });

  const transactions = [
    {
      id: "txn_demo_loan",
      amount: 25000,
      kind: "credit",
      reference: "LOAN-DEMO-0001",
      status: "posted",
    },
    {
      id: "txn_demo_inputs",
      amount: 7500,
      kind: "debit",
      reference: "INPUTS-DEMO-0001",
      status: "posted",
    },
  ];
  for (const transaction of transactions) {
    await prisma.transaction.upsert({
      where: { id: transaction.id },
      update: {},
      create: {
        ...transaction,
        tenantId: TENANT,
        walletId: "wallet_demo_wanjiku",
        currency: "KES",
        metadata: {
          settlement: "not_connected",
          note: "Demonstration ledger entry. No M-Pesa money moved.",
        },
      },
    });
  }

  const observations = [
    { variable: "rainfall", value: 42, unit: "mm", county: "Nakuru" },
    { variable: "temperature", value: 28, unit: "C", county: "Nakuru" },
    { variable: "soil_moisture", value: 68, unit: "%", county: "Nakuru" },
    { variable: "rainfall", value: 12, unit: "mm", county: "Turkana" },
  ];
  for (const [index, observation] of observations.entries()) {
    await prisma.observations.upsert({
      where: { id: `obs_demo_${index}` },
      update: {},
      create: {
        id: `obs_demo_${index}`,
        tenantId: TENANT,
        source: "seed",
        ...observation,
        country: COUNTRY,
      },
    });
  }

  const predictions = [
    {
      id: "prediction_demo_drought",
      model: "drought-screening",
      score: 63,
      label: "high",
      drivers: ["Below-normal rainfall", "Low soil moisture", "Turkana county context"],
      horizonDays: 30,
      confidence: 0.58,
      metadata: { validated: false, method: "rules-on-forecast", source: "seed" },
    },
    {
      id: "prediction_demo_flood",
      model: "flood-screening",
      score: 22,
      label: "low",
      drivers: ["Moderate rainfall forecast", "No recent flood alert"],
      horizonDays: 7,
      confidence: 0.52,
      metadata: { validated: false, method: "rules-on-forecast", source: "seed" },
    },
    {
      id: "prediction_demo_crop",
      model: "crop-stress-screening",
      score: 48,
      label: "moderate",
      drivers: ["Soil moisture below 45%", "Maize field context"],
      horizonDays: 14,
      confidence: 0.5,
      metadata: { validated: false, method: "rules-on-forecast", source: "seed" },
    },
  ];
  for (const prediction of predictions) {
    await prisma.predictions.upsert({
      where: { id: prediction.id },
      update: {},
      create: {
        tenantId: TENANT,
        ...prediction,
      },
    });
  }

  await prisma.alerts.upsert({
    where: { id: "alert_demo_drought" },
    update: {},
    create: {
      id: "alert_demo_drought",
      tenantId: TENANT,
      farmerId: farmer.id,
      county: "Turkana",
      kind: "weather",
      alertType: "advisory",
      severity: "watch",
      message:
        "Rainfall is 40% below normal in Turkana. Irrigate early and protect seedlings.",
      source: "ClimatePulse",
    },
  });

  await prisma.alerts.upsert({
    where: { id: "alert_demo_planting" },
    update: {},
    create: {
      id: "alert_demo_planting",
      tenantId: TENANT,
      county: "Nakuru",
      kind: "advisory",
      alertType: "advisory",
      severity: "info",
      message:
        "The planting window opens in two weeks. Prepare your fields now.",
      source: "ClimateShield",
    },
  });

  await prisma.loanApplication.upsert({
    where: { id: "loan_demo_input" },
    update: {},
    create: {
      id: "loan_demo_input",
      tenantId: TENANT,
      farmerId: farmer.id,
      principal: 25000,
      currency: "KES",
      purpose: "Input loan for seeds and fertilizer",
      status: "approved",
      termMonths: 6,
      interestRate: 9.5,
      creditScore: 712,
    },
  });

  await prisma.insurancePolicy.upsert({
    where: { id: "policy_demo_drought" },
    update: {},
    create: {
      id: "policy_demo_drought",
      tenantId: TENANT,
      farmerId: farmer.id,
      product: "drought",
      premium: 1800,
      coverage: 45000,
      currency: "KES",
      status: "active",
      season: "2026 long rains",
    },
  });

  const listings = [
    { id: "listing_demo_maize", commodity: "Maize", quantityKg: 5000, pricePerKg: 85 },
    { id: "listing_demo_beans", commodity: "Beans", quantityKg: 1200, pricePerKg: 120 },
    { id: "listing_demo_coffee", commodity: "Coffee", quantityKg: 800, pricePerKg: 210 },
  ];
  for (const listing of listings) {
    await prisma.marketListing.upsert({
      where: { id: listing.id },
      update: {},
      create: {
        ...listing,
        tenantId: TENANT,
        farmerId: farmer.id,
        currency: "KES",
        county: "Nakuru",
        status: "open",
      },
    });
  }

  await prisma.carbonProject.upsert({
    where: { id: "carbon_demo_restoration" },
    update: {},
    create: {
      id: "carbon_demo_restoration",
      tenantId: TENANT,
      name: "Nakuru riparian restoration",
      county: "Nakuru",
      country: COUNTRY,
      methodology: "AR-AMS0007",
      status: "verification",
      areaHa: 12,
    },
  });

  await prisma.carbonMeasurement.upsert({
    where: { id: "carbon_measurement_demo" },
    update: {},
    create: {
      id: "carbon_measurement_demo",
      tenantId: TENANT,
      projectId: "carbon_demo_restoration",
      metric: "soil_carbon",
      value: 1.2,
      unit: "tCO2e",
      verified: true,
    },
  });

  const trees = [
    {
      id: "tree_demo_001",
      species: "Acacia polyacantha",
      lat: -0.303,
      lng: 36.081,
      health: "good",
      carbonTco2e: 0.42,
    },
    {
      id: "tree_demo_002",
      species: "Croton megalocarpus",
      lat: -0.304,
      lng: 36.083,
      health: "good",
      carbonTco2e: 0.51,
    },
    {
      id: "tree_demo_003",
      species: "Markhamia lutea",
      lat: -0.306,
      lng: 36.079,
      health: "watch",
      carbonTco2e: 0.27,
    },
  ];
  for (const tree of trees) {
    await prisma.treeRecord.upsert({
      where: { id: tree.id },
      update: {},
      create: {
        ...tree,
        tenantId: TENANT,
        projectId: "carbon_demo_restoration",
        plantedOn: new Date("2025-04-12"),
        metadata: { source: "tenant tree registry", surveyed: false },
      },
    });
  }

  await prisma.carbonCredit.upsert({
    where: { id: "carbon_credit_demo" },
    update: {},
    create: {
      id: "carbon_credit_demo",
      tenantId: TENANT,
      projectId: "carbon_demo_restoration",
      vintage: 2026,
      tonnes: 1.2,
      status: "registered",
      priceUsd: 12,
      metadata: {
        tradable: true,
        registryStatus: "registered",
        registryName: "Demo Voluntary Registry",
        registryId: "DEMO-REG-2026-0001",
        registryCheck: "manual_record_not_api_verified",
        note:
          "Demonstration registry record only. ClimateOS has not queried a registry API.",
      },
    },
  });

  await prisma.marketOrder.upsert({
    where: { id: "order_demo_maize" },
    update: {},
    create: {
      id: "order_demo_maize",
      tenantId: TENANT,
      listingId: "listing_demo_maize",
      buyerName: "East Africa Processors",
      quantityKg: 5000,
      pricePerKg: 90,
      currency: "KES",
      status: "pending",
    },
  });

  await prisma.marketOrder.upsert({
    where: { id: "order_demo_contract" },
    update: {},
    create: {
      id: "order_demo_contract",
      tenantId: TENANT,
      listingId: "listing_demo_maize",
      buyerName: "East Africa Processors",
      quantityKg: 2000,
      pricePerKg: 88,
      currency: "KES",
      status: "accepted",
      metadata: {
        terms: "Delivery within 21 days; quality grade 1; payment on delivery",
        contractedAt: "2026-06-01",
        settlement: "not_connected",
      },
    },
  });

  await prisma.truckBooking.upsert({
    where: { id: "truck_demo" },
    update: {},
    create: {
      id: "truck_demo",
      tenantId: TENANT,
      farmerId: farmer.id,
      pickup: "Nakuru",
      dropoff: "Nairobi",
      tonnes: 3,
      status: "requested",
    },
  });

  await prisma.waterRiskAnalysis.upsert({
    where: { id: "water_risk_demo" },
    update: {},
    create: {
      id: "water_risk_demo",
      tenantId: TENANT,
      county: "Nakuru",
      score: 62,
      severity: "watch",
      summary: "Borehole levels are 12% below the seasonal average.",
    },
  });

  await prisma.reportRecord.upsert({
    where: { id: "report_demo" },
    update: {},
    create: {
      id: "report_demo",
      tenantId: TENANT,
      domain: "climatepulse",
      title: "Nakuru seasonal climate report",
      format: "csv",
      status: "ready",
    },
  });

  console.log("Seed complete.");
  console.log("  Farmer:    farmer@climateos.africa / DemoFarmer2026!");
  console.log("  Admin:     admin@climateos.africa / AdminDemo2026!");
  console.log("  County:    county@climateos.africa / CountyDemo2026!");
  console.log("  NGO:       ngo@climateos.africa / NgoDemo2026!");
  console.log("  Lender:    lender@climateos.africa / LenderDemo2026!");
  console.log("  Insurer:   insurer@climateos.africa / InsurerDemo2026!");
  console.log("  Carbon:    carbon@climateos.africa / CarbonDemo2026!");
  console.log("  Agri:      agri@climateos.africa / AgriDemo2026!");
  console.log("  Verifier:  verifier@climateos.africa / VerifierDemo2026!");
  console.log(`  Tenant:    ${TENANT} (shared demo sandbox)`);
  console.log(`  Farmer user: ${farmerUser.email}, admin: ${adminUser.email}, county: ${countyUser.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
