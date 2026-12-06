/**
 * Idempotent demo seed. Run with `npm run db:seed`.
 *
 * Demo accounts (change immediately outside local development):
 *   farmer@climateos.africa / DemoFarmer2026!
 *   admin@climateos.africa  / AdminDemo2026!
 *   county@climateos.africa / CountyDemo2026!
 */
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const TENANT = "org_demo_ke";
const COUNTRY = "KE";

async function main() {
  const passwordHash = await bcrypt.hash("DemoFarmer2026!", 12);
  const adminHash = await bcrypt.hash("AdminDemo2026!", 12);
  const countyHash = await bcrypt.hash("CountyDemo2026!", 12);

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
  console.log("  Farmer:   farmer@climateos.africa / DemoFarmer2026!");
  console.log("  Admin:    admin@climateos.africa / AdminDemo2026!");
  console.log("  County:   county@climateos.africa / CountyDemo2026!");
  console.log(`  Tenant:   ${TENANT}`);
  console.log(`  Users:    ${farmerUser.email}, ${adminUser.email}, ${countyUser.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
