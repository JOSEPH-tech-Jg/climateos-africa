-- ClimateOS Africa system of record
-- PostGIS is required for field and farm geometries.

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  kind text NOT NULL,
  country char(2) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(id),
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL CHECK (role IN ('farmer','extension_officer','insurer','lender','government','analyst','admin')),
  country char(2) NOT NULL,
  mfa_enabled boolean NOT NULL DEFAULT false,
  mfa_secret text,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE farmers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  national_id text NOT NULL,
  phone text NOT NULL,
  county text NOT NULL,
  country char(2) NOT NULL,
  cooperative text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE farms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id uuid NOT NULL REFERENCES farmers(id),
  name text NOT NULL,
  county text NOT NULL,
  country char(2) NOT NULL,
  area_ha numeric(10,2) NOT NULL,
  geom geometry(Point, 4326) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE fields (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farm_id uuid NOT NULL REFERENCES farms(id),
  name text NOT NULL,
  area_ha numeric(10,2) NOT NULL,
  soil_type text NOT NULL,
  geom geometry(Polygon, 4326),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE crops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  field_id uuid NOT NULL REFERENCES fields(id),
  name text NOT NULL,
  variety text NOT NULL,
  planted_on date,
  expected_harvest date,
  status text NOT NULL,
  yield_forecast_t_ha numeric(8,2)
);

CREATE TABLE livestock (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farm_id uuid NOT NULL REFERENCES farms(id),
  species text NOT NULL,
  breed text NOT NULL,
  count integer NOT NULL CHECK (count >= 0),
  health_status text NOT NULL
);

CREATE TABLE weather (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  station_code text NOT NULL,
  county text NOT NULL,
  country char(2) NOT NULL,
  observed_at timestamptz NOT NULL,
  temp_c numeric(5,2),
  rainfall_mm numeric(7,2),
  humidity_pct numeric(5,2),
  wind_kph numeric(6,2),
  soil_moisture_pct numeric(5,2)
);

CREATE TABLE climate_risks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  county text NOT NULL,
  country char(2) NOT NULL,
  hazard text NOT NULL,
  score numeric(5,2) NOT NULL,
  severity text NOT NULL,
  summary text NOT NULL,
  valid_from date NOT NULL,
  valid_to date NOT NULL
);

CREATE TABLE alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id uuid REFERENCES farmers(id),
  county text NOT NULL,
  kind text NOT NULL,
  severity text NOT NULL,
  message text NOT NULL,
  issued_at timestamptz NOT NULL DEFAULT now(),
  acknowledged_at timestamptz
);

CREATE TABLE wallets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id uuid NOT NULL REFERENCES farmers(id),
  currency char(3) NOT NULL,
  balance numeric(14,2) NOT NULL DEFAULT 0
);

CREATE TABLE loans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id uuid NOT NULL REFERENCES farmers(id),
  principal numeric(14,2) NOT NULL,
  currency char(3) NOT NULL,
  purpose text NOT NULL,
  status text NOT NULL,
  issued_at date NOT NULL
);

CREATE TABLE insurance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id uuid NOT NULL REFERENCES farmers(id),
  product text NOT NULL,
  premium numeric(14,2) NOT NULL,
  coverage numeric(14,2) NOT NULL,
  currency char(3) NOT NULL,
  status text NOT NULL,
  season text NOT NULL
);

CREATE TABLE transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_id uuid NOT NULL REFERENCES wallets(id),
  amount numeric(14,2) NOT NULL,
  currency char(3) NOT NULL,
  kind text NOT NULL CHECK (kind IN ('credit','debit')),
  reference text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE carbon_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  county text NOT NULL,
  country char(2) NOT NULL,
  methodology text NOT NULL,
  status text NOT NULL,
  area_ha numeric(12,2) NOT NULL
);

CREATE TABLE trees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES carbon_projects(id),
  species text NOT NULL,
  location geometry(Point, 4326) NOT NULL,
  planted_on date NOT NULL,
  health text NOT NULL,
  carbon_tco2e numeric(10,4) NOT NULL
);

CREATE TABLE carbon_credits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES carbon_projects(id),
  vintage integer NOT NULL,
  tonnes numeric(12,2) NOT NULL,
  status text NOT NULL,
  price_usd numeric(10,2) NOT NULL
);

CREATE TABLE buyers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  country char(2) NOT NULL,
  category text NOT NULL
);

CREATE TABLE sellers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id uuid NOT NULL REFERENCES farmers(id),
  name text NOT NULL,
  county text NOT NULL
);

CREATE TABLE markets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  county text NOT NULL,
  commodity text NOT NULL
);

CREATE TABLE contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id uuid NOT NULL REFERENCES buyers(id),
  seller_id uuid NOT NULL REFERENCES sellers(id),
  commodity text NOT NULL,
  quantity_tonnes numeric(12,2) NOT NULL,
  price_per_tonne numeric(14,2) NOT NULL,
  currency char(3) NOT NULL,
  status text NOT NULL
);

CREATE TABLE warehouses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  county text NOT NULL,
  capacity_tonnes numeric(12,2) NOT NULL,
  occupied_tonnes numeric(12,2) NOT NULL DEFAULT 0
);

CREATE TABLE vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plate text NOT NULL UNIQUE,
  kind text NOT NULL,
  warehouse_id uuid REFERENCES warehouses(id),
  status text NOT NULL
);

CREATE TABLE reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  domain text NOT NULL,
  title text NOT NULL,
  format text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES users(id),
  action text NOT NULL,
  entity text NOT NULL,
  entity_id text NOT NULL,
  at timestamptz NOT NULL DEFAULT now(),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX farms_geom_idx ON farms USING gist (geom);
CREATE INDEX fields_geom_idx ON fields USING gist (geom);
CREATE INDEX trees_location_idx ON trees USING gist (location);
CREATE INDEX weather_county_time_idx ON weather (county, observed_at DESC);
CREATE INDEX alerts_county_idx ON alerts (county, issued_at DESC);
CREATE INDEX audit_logs_entity_idx ON audit_logs (entity, at DESC);
