-- ClimateOS Africa initial schema.
-- PostGIS is only required once farm geometries move from JSON to geometry
-- columns; enabling it here makes the database ready for that migration.
DO $$
BEGIN
  CREATE EXTENSION IF NOT EXISTS postgis;
EXCEPTION WHEN OTHERS THEN
  RAISE NOTICE 'PostGIS is not available in this environment; farm geometry stays JSON until it is installed.';
END
$$;
DO $$
BEGIN
  CREATE EXTENSION IF NOT EXISTS pgcrypto;
EXCEPTION WHEN OTHERS THEN
  RAISE NOTICE 'pgcrypto is not available in this environment.';
END
$$;

-- CreateTable
CREATE TABLE "Organization" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'farmer',
    "country" TEXT NOT NULL DEFAULT 'KE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Organization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "organizationId" TEXT,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "passwordHash" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'farmer',
    "country" TEXT NOT NULL DEFAULT 'KE',
    "status" TEXT NOT NULL DEFAULT 'pending',
    "mfaEnabled" BOOLEAN NOT NULL DEFAULT false,
    "mfaSecret" TEXT,
    "language" TEXT NOT NULL DEFAULT 'en',
    "emailVerifiedAt" TIMESTAMP(3),
    "phoneVerifiedAt" TIMESTAMP(3),
    "lastLoginAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Farmer" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nationalId" TEXT,
    "phone" TEXT NOT NULL,
    "county" TEXT NOT NULL DEFAULT 'Nairobi',
    "country" TEXT NOT NULL DEFAULT 'KE',
    "cooperative" TEXT,
    "hectares" DOUBLE PRECISION NOT NULL DEFAULT 1,
    "primaryCrop" TEXT NOT NULL DEFAULT 'Maize',
    "creditScore" INTEGER NOT NULL DEFAULT 600,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Farmer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RefreshToken" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RefreshToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OtpCode" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "identifier" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "purpose" TEXT NOT NULL DEFAULT 'verify',
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "consumedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OtpCode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PasswordResetToken" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PasswordResetToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT,
    "actorId" TEXT,
    "action" TEXT NOT NULL,
    "entity" TEXT NOT NULL,
    "entityId" TEXT,
    "ip" TEXT,
    "userAgent" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Farm" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "name" TEXT NOT NULL DEFAULT 'My farm',
    "county" TEXT NOT NULL DEFAULT 'Nairobi',
    "country" TEXT NOT NULL DEFAULT 'KE',
    "areaHa" DOUBLE PRECISION NOT NULL DEFAULT 1,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "geometry" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Farm_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Field" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmId" TEXT,
    "name" TEXT NOT NULL DEFAULT 'Field',
    "crop" TEXT NOT NULL DEFAULT 'Maize',
    "areaHa" DOUBLE PRECISION NOT NULL DEFAULT 1,
    "soilType" TEXT,
    "plantingWindow" TEXT,
    "geometry" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Field_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Observations" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT DEFAULT 'Nairobi',
    "country" TEXT DEFAULT 'KE',
    "source" TEXT DEFAULT 'api',
    "variable" TEXT DEFAULT 'rainfall',
    "value" DOUBLE PRECISION DEFAULT 0,
    "unit" TEXT DEFAULT 'mm',
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "observedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Observations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Predictions" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "model" TEXT DEFAULT 'crop-recommendation',
    "score" DOUBLE PRECISION DEFAULT 0,
    "label" TEXT DEFAULT 'unknown',
    "drivers" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "horizonDays" INTEGER DEFAULT 7,
    "confidence" DOUBLE PRECISION,
    "generatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Predictions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Alerts" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "county" TEXT DEFAULT 'Nairobi',
    "country" TEXT DEFAULT 'KE',
    "kind" TEXT DEFAULT 'weather',
    "alertType" TEXT NOT NULL DEFAULT 'alert',
    "severity" TEXT NOT NULL DEFAULT 'info',
    "message" TEXT NOT NULL DEFAULT '',
    "source" TEXT DEFAULT 'ClimatePulse',
    "actionUrl" TEXT,
    "issuedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3),
    "acknowledgedAt" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Alerts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WeatherSnapshot" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT NOT NULL,
    "country" TEXT NOT NULL DEFAULT 'KE',
    "source" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "observedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WeatherSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LivestockAnimal" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmId" TEXT,
    "tag" TEXT,
    "species" TEXT DEFAULT 'cattle',
    "breed" TEXT,
    "name" TEXT,
    "sex" TEXT,
    "ageMonths" INTEGER,
    "healthStatus" TEXT NOT NULL DEFAULT 'stable',
    "lastVetVisit" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LivestockAnimal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Herd" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmId" TEXT,
    "name" TEXT NOT NULL DEFAULT 'Herd',
    "species" TEXT DEFAULT 'cattle',
    "count" INTEGER NOT NULL DEFAULT 0,
    "pasture" TEXT,
    "healthStatus" TEXT NOT NULL DEFAULT 'stable',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Herd_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LoanApplication" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "principal" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "purpose" TEXT,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "termMonths" INTEGER,
    "interestRate" DOUBLE PRECISION,
    "creditScore" INTEGER,
    "decisionNote" TEXT,
    "issuedAt" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LoanApplication_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InsurancePolicy" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "product" TEXT NOT NULL DEFAULT 'crop',
    "premium" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "coverage" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "status" TEXT NOT NULL DEFAULT 'quoted',
    "season" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InsurancePolicy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InsuranceClaim" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "policyId" TEXT,
    "farmerId" TEXT,
    "amount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "status" TEXT NOT NULL DEFAULT 'submitted',
    "reason" TEXT,
    "evidenceUrl" TEXT,
    "decidedAt" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InsuranceClaim_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CropInsurancePolicy" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "crop" TEXT DEFAULT 'Maize',
    "sumInsured" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "premium" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'quoted',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CropInsurancePolicy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LivestockInsurancePolicy" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "species" TEXT DEFAULT 'cattle',
    "count" INTEGER DEFAULT 0,
    "sumInsured" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "premium" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'quoted',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LivestockInsurancePolicy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PropertyInsurancePolicy" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "asset" TEXT DEFAULT 'farm',
    "sumInsured" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "premium" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'quoted',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PropertyInsurancePolicy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CarbonProject" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "name" TEXT NOT NULL DEFAULT 'Carbon project',
    "county" TEXT DEFAULT 'Nairobi',
    "country" TEXT DEFAULT 'KE',
    "methodology" TEXT DEFAULT 'AR-AMS0007',
    "status" TEXT NOT NULL DEFAULT 'design',
    "areaHa" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CarbonProject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CarbonMeasurement" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "projectId" TEXT,
    "metric" TEXT DEFAULT 'soil_carbon',
    "value" DOUBLE PRECISION DEFAULT 0,
    "unit" TEXT DEFAULT 'tCO2e',
    "measuredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CarbonMeasurement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TreeRecord" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "projectId" TEXT,
    "species" TEXT DEFAULT 'Acacia',
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "plantedOn" TIMESTAMP(3),
    "health" TEXT DEFAULT 'good',
    "carbonTco2e" DOUBLE PRECISION DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TreeRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CarbonCredit" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "projectId" TEXT,
    "vintage" INTEGER,
    "tonnes" DOUBLE PRECISION DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "priceUsd" DOUBLE PRECISION DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CarbonCredit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MarketListing" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "commodity" TEXT NOT NULL DEFAULT 'Maize',
    "quantityKg" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "pricePerKg" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "county" TEXT DEFAULT 'Nairobi',
    "status" TEXT NOT NULL DEFAULT 'open',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MarketListing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MarketOrder" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "listingId" TEXT,
    "buyerName" TEXT,
    "quantityKg" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "pricePerKg" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "status" TEXT NOT NULL DEFAULT 'pending',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MarketOrder_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Wallet" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "balance" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Wallet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Transaction" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "walletId" TEXT,
    "amount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "kind" TEXT NOT NULL DEFAULT 'credit',
    "reference" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TruckBooking" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "pickup" TEXT,
    "dropoff" TEXT,
    "tonnes" DOUBLE PRECISION DEFAULT 0,
    "scheduledFor" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'requested',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TruckBooking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RouteOptimization" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "origin" TEXT,
    "stops" JSONB,
    "distanceKm" DOUBLE PRECISION DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'computed',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RouteOptimization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FleetTracking" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "vehicleId" TEXT,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "speedKph" DOUBLE PRECISION DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'moving',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FleetTracking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WarehouseBooking" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "warehouse" TEXT,
    "tonnes" DOUBLE PRECISION DEFAULT 0,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'requested',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WarehouseBooking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Inventory" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "warehouse" TEXT,
    "commodity" TEXT DEFAULT 'Maize',
    "quantityKg" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "grade" TEXT,
    "status" TEXT NOT NULL DEFAULT 'stored',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Inventory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ColdStorageBooking" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "facility" TEXT,
    "tonnes" DOUBLE PRECISION DEFAULT 0,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'requested',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ColdStorageBooking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TemperatureRecord" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "facility" TEXT,
    "tempC" DOUBLE PRECISION DEFAULT 0,
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TemperatureRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DeliverySchedule" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "reference" TEXT,
    "scheduledFor" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'planned',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DeliverySchedule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DeliveryTracking" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "reference" TEXT,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "status" TEXT NOT NULL DEFAULT 'in_transit',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DeliveryTracking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RiverMonitoring" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "river" TEXT,
    "levelM" DOUBLE PRECISION DEFAULT 0,
    "flowM3s" DOUBLE PRECISION DEFAULT 0,
    "observedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RiverMonitoring_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DamMonitoring" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "dam" TEXT,
    "levelPct" DOUBLE PRECISION DEFAULT 0,
    "inflowM3s" DOUBLE PRECISION DEFAULT 0,
    "observedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DamMonitoring_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BoreholeMonitoring" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "borehole" TEXT,
    "depthM" DOUBLE PRECISION DEFAULT 0,
    "yieldM3h" DOUBLE PRECISION DEFAULT 0,
    "observedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BoreholeMonitoring_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReservoirMonitoring" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "reservoir" TEXT,
    "levelPct" DOUBLE PRECISION DEFAULT 0,
    "observedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReservoirMonitoring_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IrrigationRecord" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "fieldId" TEXT,
    "method" TEXT DEFAULT 'drip',
    "volumeM3" DOUBLE PRECISION DEFAULT 0,
    "scheduledFor" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'planned',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "IrrigationRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaterAllocation" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "source" TEXT,
    "volumeM3" DOUBLE PRECISION DEFAULT 0,
    "period" TEXT,
    "status" TEXT NOT NULL DEFAULT 'approved',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WaterAllocation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaterRiskAnalysis" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT,
    "score" DOUBLE PRECISION DEFAULT 0,
    "severity" TEXT DEFAULT 'info',
    "summary" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WaterRiskAnalysis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaterShortagePrediction" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT,
    "horizonDays" INTEGER DEFAULT 30,
    "probability" DOUBLE PRECISION DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WaterShortagePrediction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaterDemandForecast" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT,
    "demandM3" DOUBLE PRECISION DEFAULT 0,
    "period" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WaterDemandForecast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NationalFoodSecurityDashboard" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "country" TEXT DEFAULT 'KE',
    "score" DOUBLE PRECISION DEFAULT 0,
    "summary" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NationalFoodSecurityDashboard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NationalClimateDashboard" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "country" TEXT DEFAULT 'KE',
    "temperatureC" DOUBLE PRECISION DEFAULT 0,
    "rainfallMm" DOUBLE PRECISION DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NationalClimateDashboard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NationalRiskDashboard" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "country" TEXT DEFAULT 'KE',
    "score" DOUBLE PRECISION DEFAULT 0,
    "hazards" JSONB,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NationalRiskDashboard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CountyClimateScore" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT,
    "score" DOUBLE PRECISION DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CountyClimateScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CountyFoodSecurityScore" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT,
    "score" DOUBLE PRECISION DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CountyFoodSecurityScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CountyResilienceScore" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT,
    "score" DOUBLE PRECISION DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CountyResilienceScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmergencyPlan" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "title" TEXT,
    "county" TEXT,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmergencyPlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ResourceAllocation" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "resource" TEXT,
    "quantity" DOUBLE PRECISION DEFAULT 0,
    "county" TEXT,
    "status" TEXT NOT NULL DEFAULT 'approved',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ResourceAllocation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HumanitarianTarget" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT,
    "peopleTargeted" INTEGER DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'active',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HumanitarianTarget_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClimatePolicySimulation" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "policy" TEXT,
    "scenario" JSONB,
    "outcome" JSONB,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ClimatePolicySimulation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EconomicImpactForecast" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "county" TEXT,
    "gdpImpactPct" DOUBLE PRECISION DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EconomicImpactForecast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdaptationPlan" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "title" TEXT,
    "county" TEXT,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdaptationPlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cooperative" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "name" TEXT NOT NULL DEFAULT 'Cooperative',
    "county" TEXT,
    "members" INTEGER DEFAULT 0,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Cooperative_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GroupFinancing" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "groupName" TEXT,
    "amount" DOUBLE PRECISION DEFAULT 0,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "status" TEXT NOT NULL DEFAULT 'open',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GroupFinancing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GroupInsurance" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "groupName" TEXT,
    "product" TEXT,
    "premium" DOUBLE PRECISION DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'quoted',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GroupInsurance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Course" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "title" TEXT NOT NULL DEFAULT 'Course',
    "language" TEXT NOT NULL DEFAULT 'en',
    "durationMinutes" INTEGER DEFAULT 30,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Course_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Certification" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "name" TEXT NOT NULL DEFAULT 'Certificate',
    "issuer" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Certification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Enrollment" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "courseId" TEXT,
    "userId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'enrolled',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Enrollment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Discussion" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "title" TEXT,
    "body" TEXT,
    "authorId" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Discussion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExpertPanel" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "topic" TEXT,
    "experts" JSONB,
    "scheduledFor" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExpertPanel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExpertAdvice" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "question" TEXT,
    "answer" TEXT,
    "expertId" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExpertAdvice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GreenJob" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "title" TEXT,
    "organization" TEXT,
    "location" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GreenJob_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClimateJob" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "title" TEXT,
    "organization" TEXT,
    "location" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ClimateJob_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "userId" TEXT,
    "channel" TEXT NOT NULL DEFAULT 'sms',
    "to" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'queued',
    "provider" TEXT,
    "providerId" TEXT,
    "error" TEXT,
    "sentAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConsentRecord" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT,
    "userId" TEXT,
    "kind" TEXT NOT NULL,
    "version" TEXT NOT NULL DEFAULT '1.0',
    "granted" BOOLEAN NOT NULL DEFAULT true,
    "ip" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ConsentRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnalyticsEvent" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT,
    "userId" TEXT,
    "name" TEXT NOT NULL,
    "properties" JSONB,
    "sessionId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnalyticsEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactMessage" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "subject" TEXT,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContactMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DemoRequest" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "organization" TEXT NOT NULL,
    "role" TEXT,
    "country" TEXT NOT NULL DEFAULT 'KE',
    "message" TEXT,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DemoRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReportRecord" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "domain" TEXT,
    "title" TEXT,
    "format" TEXT NOT NULL DEFAULT 'pdf',
    "status" TEXT NOT NULL DEFAULT 'ready',
    "url" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReportRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Organization_country_idx" ON "Organization"("country");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_phone_key" ON "User"("phone");

-- CreateIndex
CREATE INDEX "User_tenantId_idx" ON "User"("tenantId");

-- CreateIndex
CREATE INDEX "User_status_idx" ON "User"("status");

-- CreateIndex
CREATE INDEX "Farmer_tenantId_idx" ON "Farmer"("tenantId");

-- CreateIndex
CREATE INDEX "Farmer_userId_idx" ON "Farmer"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "RefreshToken_tokenHash_key" ON "RefreshToken"("tokenHash");

-- CreateIndex
CREATE INDEX "RefreshToken_userId_idx" ON "RefreshToken"("userId");

-- CreateIndex
CREATE INDEX "OtpCode_identifier_purpose_idx" ON "OtpCode"("identifier", "purpose");

-- CreateIndex
CREATE UNIQUE INDEX "PasswordResetToken_tokenHash_key" ON "PasswordResetToken"("tokenHash");

-- CreateIndex
CREATE INDEX "PasswordResetToken_userId_idx" ON "PasswordResetToken"("userId");

-- CreateIndex
CREATE INDEX "AuditLog_tenantId_createdAt_idx" ON "AuditLog"("tenantId", "createdAt");

-- CreateIndex
CREATE INDEX "AuditLog_actorId_idx" ON "AuditLog"("actorId");

-- CreateIndex
CREATE INDEX "Farm_tenantId_idx" ON "Farm"("tenantId");

-- CreateIndex
CREATE INDEX "Farm_farmerId_idx" ON "Farm"("farmerId");

-- CreateIndex
CREATE INDEX "Field_tenantId_idx" ON "Field"("tenantId");

-- CreateIndex
CREATE INDEX "Field_farmId_idx" ON "Field"("farmId");

-- CreateIndex
CREATE INDEX "Observations_tenantId_observedAt_idx" ON "Observations"("tenantId", "observedAt");

-- CreateIndex
CREATE INDEX "Observations_tenantId_variable_idx" ON "Observations"("tenantId", "variable");

-- CreateIndex
CREATE INDEX "Predictions_tenantId_generatedAt_idx" ON "Predictions"("tenantId", "generatedAt");

-- CreateIndex
CREATE INDEX "Alerts_tenantId_alertType_idx" ON "Alerts"("tenantId", "alertType");

-- CreateIndex
CREATE INDEX "Alerts_tenantId_issuedAt_idx" ON "Alerts"("tenantId", "issuedAt");

-- CreateIndex
CREATE INDEX "WeatherSnapshot_tenantId_county_observedAt_idx" ON "WeatherSnapshot"("tenantId", "county", "observedAt");

-- CreateIndex
CREATE INDEX "LivestockAnimal_tenantId_idx" ON "LivestockAnimal"("tenantId");

-- CreateIndex
CREATE INDEX "Herd_tenantId_idx" ON "Herd"("tenantId");

-- CreateIndex
CREATE INDEX "LoanApplication_tenantId_status_idx" ON "LoanApplication"("tenantId", "status");

-- CreateIndex
CREATE INDEX "InsurancePolicy_tenantId_status_idx" ON "InsurancePolicy"("tenantId", "status");

-- CreateIndex
CREATE INDEX "InsuranceClaim_tenantId_status_idx" ON "InsuranceClaim"("tenantId", "status");

-- CreateIndex
CREATE INDEX "CropInsurancePolicy_tenantId_idx" ON "CropInsurancePolicy"("tenantId");

-- CreateIndex
CREATE INDEX "LivestockInsurancePolicy_tenantId_idx" ON "LivestockInsurancePolicy"("tenantId");

-- CreateIndex
CREATE INDEX "PropertyInsurancePolicy_tenantId_idx" ON "PropertyInsurancePolicy"("tenantId");

-- CreateIndex
CREATE INDEX "CarbonProject_tenantId_status_idx" ON "CarbonProject"("tenantId", "status");

-- CreateIndex
CREATE INDEX "CarbonMeasurement_tenantId_measuredAt_idx" ON "CarbonMeasurement"("tenantId", "measuredAt");

-- CreateIndex
CREATE INDEX "TreeRecord_tenantId_idx" ON "TreeRecord"("tenantId");

-- CreateIndex
CREATE INDEX "CarbonCredit_tenantId_idx" ON "CarbonCredit"("tenantId");

-- CreateIndex
CREATE INDEX "MarketListing_tenantId_status_idx" ON "MarketListing"("tenantId", "status");

-- CreateIndex
CREATE INDEX "MarketOrder_tenantId_status_idx" ON "MarketOrder"("tenantId", "status");

-- CreateIndex
CREATE INDEX "Wallet_tenantId_idx" ON "Wallet"("tenantId");

-- CreateIndex
CREATE INDEX "Transaction_tenantId_createdAt_idx" ON "Transaction"("tenantId", "createdAt");

-- CreateIndex
CREATE INDEX "TruckBooking_tenantId_status_idx" ON "TruckBooking"("tenantId", "status");

-- CreateIndex
CREATE INDEX "RouteOptimization_tenantId_idx" ON "RouteOptimization"("tenantId");

-- CreateIndex
CREATE INDEX "FleetTracking_tenantId_createdAt_idx" ON "FleetTracking"("tenantId", "createdAt");

-- CreateIndex
CREATE INDEX "WarehouseBooking_tenantId_idx" ON "WarehouseBooking"("tenantId");

-- CreateIndex
CREATE INDEX "Inventory_tenantId_idx" ON "Inventory"("tenantId");

-- CreateIndex
CREATE INDEX "ColdStorageBooking_tenantId_idx" ON "ColdStorageBooking"("tenantId");

-- CreateIndex
CREATE INDEX "TemperatureRecord_tenantId_recordedAt_idx" ON "TemperatureRecord"("tenantId", "recordedAt");

-- CreateIndex
CREATE INDEX "DeliverySchedule_tenantId_idx" ON "DeliverySchedule"("tenantId");

-- CreateIndex
CREATE INDEX "DeliveryTracking_tenantId_createdAt_idx" ON "DeliveryTracking"("tenantId", "createdAt");

-- CreateIndex
CREATE INDEX "RiverMonitoring_tenantId_observedAt_idx" ON "RiverMonitoring"("tenantId", "observedAt");

-- CreateIndex
CREATE INDEX "DamMonitoring_tenantId_observedAt_idx" ON "DamMonitoring"("tenantId", "observedAt");

-- CreateIndex
CREATE INDEX "BoreholeMonitoring_tenantId_observedAt_idx" ON "BoreholeMonitoring"("tenantId", "observedAt");

-- CreateIndex
CREATE INDEX "ReservoirMonitoring_tenantId_observedAt_idx" ON "ReservoirMonitoring"("tenantId", "observedAt");

-- CreateIndex
CREATE INDEX "IrrigationRecord_tenantId_idx" ON "IrrigationRecord"("tenantId");

-- CreateIndex
CREATE INDEX "WaterAllocation_tenantId_idx" ON "WaterAllocation"("tenantId");

-- CreateIndex
CREATE INDEX "WaterRiskAnalysis_tenantId_idx" ON "WaterRiskAnalysis"("tenantId");

-- CreateIndex
CREATE INDEX "WaterShortagePrediction_tenantId_idx" ON "WaterShortagePrediction"("tenantId");

-- CreateIndex
CREATE INDEX "WaterDemandForecast_tenantId_idx" ON "WaterDemandForecast"("tenantId");

-- CreateIndex
CREATE INDEX "NationalFoodSecurityDashboard_tenantId_idx" ON "NationalFoodSecurityDashboard"("tenantId");

-- CreateIndex
CREATE INDEX "NationalClimateDashboard_tenantId_idx" ON "NationalClimateDashboard"("tenantId");

-- CreateIndex
CREATE INDEX "NationalRiskDashboard_tenantId_idx" ON "NationalRiskDashboard"("tenantId");

-- CreateIndex
CREATE INDEX "CountyClimateScore_tenantId_idx" ON "CountyClimateScore"("tenantId");

-- CreateIndex
CREATE INDEX "CountyFoodSecurityScore_tenantId_idx" ON "CountyFoodSecurityScore"("tenantId");

-- CreateIndex
CREATE INDEX "CountyResilienceScore_tenantId_idx" ON "CountyResilienceScore"("tenantId");

-- CreateIndex
CREATE INDEX "EmergencyPlan_tenantId_idx" ON "EmergencyPlan"("tenantId");

-- CreateIndex
CREATE INDEX "ResourceAllocation_tenantId_idx" ON "ResourceAllocation"("tenantId");

-- CreateIndex
CREATE INDEX "HumanitarianTarget_tenantId_idx" ON "HumanitarianTarget"("tenantId");

-- CreateIndex
CREATE INDEX "ClimatePolicySimulation_tenantId_idx" ON "ClimatePolicySimulation"("tenantId");

-- CreateIndex
CREATE INDEX "EconomicImpactForecast_tenantId_idx" ON "EconomicImpactForecast"("tenantId");

-- CreateIndex
CREATE INDEX "AdaptationPlan_tenantId_idx" ON "AdaptationPlan"("tenantId");

-- CreateIndex
CREATE INDEX "Cooperative_tenantId_idx" ON "Cooperative"("tenantId");

-- CreateIndex
CREATE INDEX "GroupFinancing_tenantId_idx" ON "GroupFinancing"("tenantId");

-- CreateIndex
CREATE INDEX "GroupInsurance_tenantId_idx" ON "GroupInsurance"("tenantId");

-- CreateIndex
CREATE INDEX "Course_tenantId_idx" ON "Course"("tenantId");

-- CreateIndex
CREATE INDEX "Certification_tenantId_idx" ON "Certification"("tenantId");

-- CreateIndex
CREATE INDEX "Enrollment_tenantId_idx" ON "Enrollment"("tenantId");

-- CreateIndex
CREATE INDEX "Discussion_tenantId_createdAt_idx" ON "Discussion"("tenantId", "createdAt");

-- CreateIndex
CREATE INDEX "ExpertPanel_tenantId_idx" ON "ExpertPanel"("tenantId");

-- CreateIndex
CREATE INDEX "ExpertAdvice_tenantId_idx" ON "ExpertAdvice"("tenantId");

-- CreateIndex
CREATE INDEX "GreenJob_tenantId_idx" ON "GreenJob"("tenantId");

-- CreateIndex
CREATE INDEX "ClimateJob_tenantId_idx" ON "ClimateJob"("tenantId");

-- CreateIndex
CREATE INDEX "Notification_tenantId_createdAt_idx" ON "Notification"("tenantId", "createdAt");

-- CreateIndex
CREATE INDEX "Notification_status_idx" ON "Notification"("status");

-- CreateIndex
CREATE INDEX "ConsentRecord_userId_idx" ON "ConsentRecord"("userId");

-- CreateIndex
CREATE INDEX "AnalyticsEvent_name_createdAt_idx" ON "AnalyticsEvent"("name", "createdAt");

-- CreateIndex
CREATE INDEX "ContactMessage_status_createdAt_idx" ON "ContactMessage"("status", "createdAt");

-- CreateIndex
CREATE INDEX "DemoRequest_status_createdAt_idx" ON "DemoRequest"("status", "createdAt");

-- CreateIndex
CREATE INDEX "ReportRecord_tenantId_idx" ON "ReportRecord"("tenantId");

