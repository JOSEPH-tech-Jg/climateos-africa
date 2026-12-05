# ClimateOS Africa - UML Diagrams and User Flows

## User Flow: Farmer Registration

```
Farmer --> Mobile App: Register farm
Mobile App --> API: POST /climateshield/farms
API --> PostgreSQL: Store farm record
API --> AI Service: Compute credit score
API --> Response: Farm registered + credit score
Mobile App --> Farmer: Display farm details & credit score
```

## User Flow: Climate Alert

```
Weather API --> ClimatePulse: Ingest rainfall data
ClimatePulse --> AI Model: Predict flood risk
AI Model --> ClimatePulse: Return risk score
ClimatePulse --> Alert: Create alert (severity: warning)
ClimatePulse --> Alert Reviewer: Queue for review
Alert Reviewer --> Alert: Publish alert
Alert --> SMS/WhatsApp: Notify farmers
Alert --> Mobile App: Push notification
```

## User Flow: Loan Application

```
Farmer --> ClimateFinance: Apply for loan
ClimateFinance --> AI Credit Score: Compute score
AI Credit Score --> ClimateFinance: Return score
ClimateFinance --> Decision: Approve/Reject
ClimateFinance --> M-Pesa: Disburse funds
ClimateFinance --> Farmer: Confirm loan
```

## Data Flow Diagram

```
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│  Weather API │      │  Satellites  │      │   IoT Sensors│
└──────────────┘      └──────┬───────┘      └──────┬───────┘
       │                     │                     │
       ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────┐
│              Data Ingestion Layer                       │
│  (Validation, Normalization, Fraud Detection)           │
└─────────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────┐
│              PostgreSQL / PostGIS                       │
│  (Observations, Predictions, Alerts, Farms, etc.)       │
└─────────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────┐
│              AI / ML Services                           │
│  (Crop recommendation, Flood prediction, Drought pred) │
└─────────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────┐
│              NestJS API                                 │
│  (REST API, RBAC, Tenant isolation, Audit logs)         │
└─────────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────┐
│              Frontend (Next.js)                         │
│  (Dashboards, Mobile app, USSD, SMS, WhatsApp)          │
└─────────────────────────────────────────────────────────┘
```

## Sequence Diagram: Alert Publication

```
Farmer --> Mobile App: Subscribe to alerts
ClimatePulse --> AI Model: Predict drought
AI Model --> ClimatePulse: Risk score = 0.8
ClimatePulse --> Alert: Create alert (status=draft)
ClimatePulse --> Reviewer: Notify for review
Reviewer --> Alert: Publish (status=published)
Alert --> SMS Gateway: Send SMS
Alert --> Push Service: Send push notification
Farmer <-- Mobile App: Receive alert
```

## Entity Relationship Diagram (Simplified)

```
tenants 1----* tenant_memberships
tenants 1----* farms
tenants 1----* fields
tenants 1----* observations
tenants 1----* predictions
tenants 1----* alerts
tenants 1----* loan_applications
tenants 1----* insurance_policies
tenants 1----* carbon_projects
tenants 1----* market_listings

principals 1----* tenant_memberships
principals 1----* farm_memberships
principals 1----* data_consents

farms 1----* fields
farms 1----* farm_memberships

fields 1----* observations

carbon_projects 1----* carbon_measurements
```
