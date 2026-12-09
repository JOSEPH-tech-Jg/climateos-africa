-- Harvest history. This is the only accepted basis for a "historical yield"
-- factor; the platform never invents a yield figure. areaHa and yieldKg default
-- to 0 so a partial record is visible rather than silently plausible.

CREATE TABLE "YieldRecord" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmerId" TEXT,
    "fieldId" TEXT,
    "crop" TEXT NOT NULL DEFAULT 'Maize',
    "season" TEXT,
    "areaHa" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "yieldKg" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "harvestedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "YieldRecord_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "YieldRecord_tenantId_crop_idx" ON "YieldRecord"("tenantId", "crop");
CREATE INDEX "YieldRecord_tenantId_harvestedAt_idx" ON "YieldRecord"("tenantId", "harvestedAt");

-- Row Level Security, matching 202612060002_rls for every tenant-scoped table.
ALTER TABLE "YieldRecord" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON "YieldRecord";
CREATE POLICY tenant_isolation ON "YieldRecord"
  USING (
    current_setting('app.tenant_id', true) IS NULL
    OR current_setting('app.tenant_id', true) = ''
    OR "tenantId" = current_setting('app.tenant_id', true)
  )
  WITH CHECK (
    current_setting('app.tenant_id', true) IS NULL
    OR current_setting('app.tenant_id', true) = ''
    OR "tenantId" = current_setting('app.tenant_id', true)
  );
