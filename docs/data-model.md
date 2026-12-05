# ClimateOS Africa - Data Model

## Overview

The data model is designed for multi-tenant isolation with Row Level Security (RLS) on all tables. Each table includes a tenantId column for tenant isolation.

## Core Entities

### Tenants
Organizations that use the platform (government, NGO, bank, insurer, agribusiness, cooperative).

### Principals
Authenticated identities from identity providers (Azure AD / Entra ID).

### TenantMemberships
Links principals to tenants with roles (tenant_admin, analyst, field_officer, finance_officer, viewer).

### Farms
Farm registry with geospatial centroids.

### Fields
Field boundaries stored as PostGIS MultiPolygon geometries.

### Observations
Climate and sensor observations with geospatial locations.

### Predictions
AI model predictions with subject type (field, farm, admin_area, country).

### Alerts
Climate alerts with severity levels and publication workflow.

### DataConsents
GDPR and African data protection compliance consents.

### LoanApplications
Climate-smart loan applications.

### InsurancePolicies
Insurance policies for farms, livestock, crops, and property.

### InsuranceClaims
Insurance claims with satellite verification.

### CarbonProjects
Carbon restoration projects with MRV monitoring.

### CarbonMeasurements
Carbon sequestration measurements.

### MarketListings
Agricultural product listings for marketplace.

### MarketOrders
Buy orders from buyers.

### LivestockAnimals
Livestock registry with individual animal tracking.

### Herds
Livestock herd management.

### HealthRecords
Livestock health monitoring records.

### FarmMemberships
Links farmers to farms with roles.

## Row Level Security

All tables have RLS enabled with policies that filter by tenant_id. This ensures tenants can only access their own data.

## Indexes

Key indexes for performance:
- Tenant-scoped queries on all tables
- Geospatial indexes (GIST) on PostGIS geometries
- Time-series indexes on observation and prediction timestamps
