# ClimateOS Africa - System Architecture

## Overview

ClimateOS Africa is a modular, enterprise-grade climate resilience platform designed for country-by-country deployment across Africa. The platform consists of 12 product modules sharing identity, consent, geospatial data, events, and audit services.

## Logical Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                          Experience Layer                                       │
│  Web (Next.js)  ·  Mobile (Android/iOS)  ·  USSD/SMS/WhatsApp  ·  Partner APIs │
└─────────────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────────────┐
                    │   Edge Layer              │
                    │   Azure Front Door / WAF  │
                    │   / API Management        │
                    └─────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
   ┌─────────┐         ┌─────────┐          ┌─────────┐
   │ Entra ID  │         │  NestJS   │          │  FastAPI │
   │ (OAuth2)  │         │  API      │          │  AI/ML   │
   └─────────┘         │  API      │          │  Service  │
                       │  API      │          │          │
                       └─────────┼─────────┘          │
                                 │                     │
                                 ▼                     ▼
                          ┌─────────────────────────────┐
                          │   Event Broker (Azure      │
                          │   Service Bus / Event Hubs) │
                          └─────────────────────────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              ▼                  ▼                  ▼
        ┌──────────┐      ┌──────────┐      ┌──────────┐
        │PostgreSQL│      │  Data Lake │      │  GIS     │
        │ + PostGIS│      │ (Azure ADLS│      │ Processing │
        │           │      │ Gen2)     │      │ (Mapbox)  │
        └──────────┘      └──────────┘      └──────────┘
```

## Service Boundaries

### Identity & Tenant Service
- External OIDC federation (Azure AD / Entra ID)
- Tenant membership, roles, MFA policy
- Service identities

### ClimatePulse Service
- Source adapters, normalized observation catalog
- Forecast products, geospatial alert lifecycle
- Human review and publication

### ClimateShield Service
- Farmer/farm/field records, consent
- Advisories, translation and delivery receipts

### ClimateFinance Service
- Applications and lender decisions
- Product configuration, insurance policy/claim orchestration

### ClimateCarbon Service
- Project boundaries, monitoring evidence
- Methodology/version, verifier workflow

### ClimateMarket Service
- Product listings, discovery, contracts
- Logistics coordination and payment orchestration

### ClimateLivestock Service
- Animal registration, herd management
- Health monitoring, grazing tracking

### ClimateInsurance Service
- Crop/livestock/property insurance
- Automated claims with satellite verification

### ClimateLogistics Service
- Truck matching, route optimization
- Warehouse booking, cold storage
- Delivery tracking

### ClimateWater Service
- River/dam monitoring, irrigation management
- Water allocation planning, shortage prediction

### ClimateGov Service
- National/county dashboards
- Emergency planning, resource allocation

### ClimateCommunity Service
- Cooperative management, group financing
- E-learning, knowledge sharing

### ClimateAI Service
- 8 AI models: crop recommendation, disease detection,
  flood prediction, drought prediction, yield forecast,
  carbon measurement, credit scoring, market demand

## Security Design

- Role Based Access Control (RBAC)
- Data Encryption at rest and in transit
- Audit Logs (append-only)
- Fraud Detection
- GDPR Compliance
- African Data Protection Compliance

## Data Flow

1. **Ingestion**: Satellite data, weather APIs, soil sensors, IoT devices, farmer reports
2. **Normalization**: Data validation, fraud detection, real-time streaming
3. **Storage**: PostgreSQL/PostGIS for operational data, Azure Data Lake for raw data
4. **Processing**: Event architecture, GIS processing, ML inference
5. **Publication**: Reviewed alerts, forecasts, dashboards, API responses

## Deployment Architecture

- **Cloud**: Azure
- **Container Orchestration**: Kubernetes, Docker
- **Database**: Azure Database for PostgreSQL (PostGIS)
- **Data Lake**: Azure Data Lake Storage Gen2
- **Edge**: Azure Front Door / WAF / API Management
- **Identity**: Azure AD / Entra ID / OAuth2-OIDC / MFA
