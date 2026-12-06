-- Row Level Security for every tenant-scoped table.
--
-- The API already enforces tenancy in the JWT guard, the @Tenant() decorator
-- and the Prisma middleware. This migration is defence in depth: the same
-- PostgreSQL role can be used for every tenant as long as the application sets
-- app.tenant_id for the transaction:
--
--   BEGIN;
--   SELECT set_config('app.tenant_id', '<tenant-id>', true);
--   ...queries...
--   COMMIT;
--
-- When app.tenant_id is unset the policy stays permissive so local tooling and
-- migrations keep working. Production deployments that want strict RLS should
-- set app.tenant_id on every request (see docs/security.md).

DO $$
DECLARE
  target record;
BEGIN
  FOR target IN
    SELECT table_name
    FROM information_schema.columns
    WHERE table_schema = 'public' AND column_name = 'tenantId'
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', target.table_name);
    EXECUTE format('DROP POLICY IF EXISTS tenant_isolation ON %I', target.table_name);
    EXECUTE format($policy$
      CREATE POLICY tenant_isolation ON %I
      USING (
        current_setting('app.tenant_id', true) IS NULL
        OR current_setting('app.tenant_id', true) = ''
        OR "tenantId" = current_setting('app.tenant_id', true)
      )
      WITH CHECK (
        current_setting('app.tenant_id', true) IS NULL
        OR current_setting('app.tenant_id', true) = ''
        OR "tenantId" = current_setting('app.tenant_id', true)
      )
    $policy$, target.table_name);
  END LOOP;
END
$$;

-- Helpful indexes for the most common tenant + recency queries.
CREATE INDEX IF NOT EXISTS "Alerts_tenantId_issuedAt_idx" ON "Alerts" ("tenantId", "issuedAt");
CREATE INDEX IF NOT EXISTS "Observations_tenantId_observedAt_idx" ON "Observations" ("tenantId", "observedAt");
CREATE INDEX IF NOT EXISTS "Notification_tenantId_createdAt_idx" ON "Notification" ("tenantId", "createdAt");
CREATE INDEX IF NOT EXISTS "AuditLog_tenantId_createdAt_idx" ON "AuditLog" ("tenantId", "createdAt");
