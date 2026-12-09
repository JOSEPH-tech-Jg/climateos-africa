# ClimateOS Africa — The Living Land

An AI-powered operating system for climate resilience, food security, agricultural finance and commerce across Africa. The product combines a living-landscape front end with a multi-tenant NestJS API, PostgreSQL/Prisma data model and optional provider integrations for weather, SMS, payments and AI.

> **Read this before quoting a capability.** ClimateOS is a working
> decision-support platform, not a validated prediction system, licensed
> financial provider or carbon registry. The authoritative status of every
> capability is in [`docs/claims-and-evidence.md`](docs/claims-and-evidence.md)
> and [`docs/vision-alignment.md`](docs/vision-alignment.md), and at
> `/api/system/capabilities` (rendered at `/status`). Live, simulated, manual
> and unavailable data are labelled in the product. No predictive accuracy or
> uptime percentage is claimed until measured and reviewed.

## What is in this repository

| Path | Purpose |
| --- | --- |
| `apps/web` | Next.js 16 web app (mobile-first, EN/Kiswahili, PWA, 12 module routes) |
| `backend` | NestJS 11 API, Prisma schema, migrations, seed and integrations |
| `packages/*` | Shared UI, maps, charts, components and utilities |
| `docs` | Architecture, data model, interaction specs, roadmap, OpenAPI and the [claims and evidence register](docs/claims-and-evidence.md) |
| `infrastructure` | Kubernetes manifests, security policies, monitoring probes and Docker notes |
| `ai-engine` | Dependency-free Python inference services with tests |
| `services` | Domain service scaffolds behind the single product API |
| `tests` | Documentation compliance tests |
| `.github/workflows` | CI: typecheck, unit tests, builds and Playwright smoke tests |

### The twelve modules

ClimatePulse (weather and alerts) · ClimateShield (farms and advisories) · ClimateLivestock · ClimateFinance · ClimateInsurance · ClimateCarbon · ClimateMarket · ClimateLogistics · ClimateWater · ClimateGov · ClimateCommunity · ClimateAI.

Every module reads and writes real tenant data through the API. Module pages also include a live records table and a create form where the role permits it. Each module page links to its sub-pages and carries a visible data-mode notice; `/status` explains what is live, simulated, manual or unavailable.

### Data honesty

- Live weather comes from Open-Meteo and carries `source`, `generatedAt` and a
  synthetic-fallback label when the provider fails.
- SMS, email, payments and AI fall back to console/simulator/rule-based modes
  unless their provider keys are configured. The API reports the active mode.
- County food-security scores, market prices, tree and carbon records are
  tenant or operator entered. They are never presented as official feeds.
- Carbon credits are only shown to buyers after a verifier records a registry
  name and ID. ClimateOS does not query a registry API.

### Vision alignment

Every function in `climateos africa logic.txt` that can be computed from data
available to this repository is implemented and labelled **unvalidated**. The
claim-by-claim truth table lives in
[`docs/vision-alignment.md`](docs/vision-alignment.md) and is returned by
`GET /api/vision/alignment`.

| New capability | Endpoint | Basis |
| --- | --- | --- |
| 90-day drought outlook | `GET /api/vision/seasonal-outlook` | 5-year Open-Meteo archive frequency + 16-day forecast |
| Crop-switch recommendation | `GET /api/vision/crop-recommendation` | Water-balance and heat-stress ranking of 10 crops |
| Next-month price direction | `GET /api/vision/price-forecast` | Linear trend on monthly median asking prices |
| Composite credit assessment | `GET /api/vision/credit-assessment` | Repayment, historical yield, water, climate and market factors |
| Weather-trigger claim assessment | `GET /api/vision/claims/:id/assessment` | Observed window against climatology; human review only |
| Investor impact totals | `GET /api/vision/impact` | Farms, food, water, trees, carbon and credits from records |
| County food-security forecast | `GET /api/vision/food-security-forecast` | Stored assessment + seasonal drought probability |
| Harvest records | `GET/POST /api/vision/yields` | Real records; historical yield is never invented |

The program does **not** claim a 100% match. Validated models, satellite
verification, registry APIs, licensed underwriting/settlement, official
government feeds and continental scale remain external requirements. The
alignment document lists exactly why each row is not yet "Verified".

## Stack

- **Web:** Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS, Lucide icons, Sonner.
- **API:** NestJS 11, Prisma 5, PostgreSQL, JWT access + rotating refresh cookies, TOTP MFA, Helmet, throttling, Swagger.
- **Integrations:** Open-Meteo (keyless weather), Africa's Talking SMS, M-Pesa Daraja STK push, OpenAI-compatible AI, Resend/console email. Each adapter degrades safely when unconfigured.
- **Tenancy:** JWT payload → `@Tenant()` decorator → `AsyncLocalStorage` → Prisma middleware, plus PostgreSQL row-level security policies as defence in depth.

## Quick start with Docker

Requirements: Docker Desktop with Compose.

```bash
cp backend/.env.example backend/.env
cp apps/web/.env.example apps/web/.env
# edit backend/.env: set strong JWT secrets; leave provider keys empty to use fallbacks
docker compose up --build
```

- Web: <http://localhost:3020>
- API: <http://localhost:4000/api>
- Swagger: <http://localhost:4000/api/docs>
- PostgreSQL: `localhost:5433`

The API container runs migrations and the idempotent seed on first start. To seed manually:

```bash
docker compose exec api npm run prisma:seed
```

## Local development (without Docker)

Requirements: Node.js 20+, PostgreSQL 14+.

```bash
npm install
cp backend/.env.example backend/.env
cp apps/web/.env.example apps/web/.env
# point DATABASE_URL at your PostgreSQL instance
npm run prisma:generate
npm run prisma:deploy
npm run prisma:seed
npm run dev
```

`npm run dev` starts the web app on <http://localhost:3020> and the API on <http://localhost:4000>. The web app proxies `/api/*` to the API through `next.config.js`, so browser cookies stay same-origin.

### Demo accounts (seed only)

| Role | Email | Password |
| --- | --- | --- |
| Farmer | `farmer@climateos.africa` | `DemoFarmer2026!` |
| Admin | `admin@climateos.africa` | `AdminDemo2026!` |
| County / government | `county@climateos.africa` | `CountyDemo2026!` |
| NGO | `ngo@climateos.africa` | `NgoDemo2026!` |
| Lender | `lender@climateos.africa` | `LenderDemo2026!` |
| Insurer | `insurer@climateos.africa` | `InsurerDemo2026!` |
| Carbon buyer | `carbon@climateos.africa` | `CarbonDemo2026!` |
| Agribusiness | `agri@climateos.africa` | `AgriDemo2026!` |
| Carbon verifier | `verifier@climateos.africa` | `VerifierDemo2026!` |

Demo tenant: `org_demo_ke`. All demo accounts share one sandbox tenant so the
role workflows can be explored together. That is a demonstration convenience,
**not** a production data-sharing model: real partners must be separate tenants
with explicit agreements and consent. **Change or remove these accounts before
exposing a public environment.**

Registration uses a phone OTP. In development, set `EXPOSE_OTP=true` to return the code in the API response; in production, configure Africa's Talking or another SMS provider and set `EXPOSE_OTP=false`.

## Environment

See [`backend/.env.example`](backend/.env.example) and [`apps/web/.env.example`](apps/web/.env.example) for every variable. The important ones:

- `DATABASE_URL` — PostgreSQL connection string.
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` — long random strings, unique per environment.
- `COOKIE_SECURE=true` and HTTPS in production.
- `WEB_ORIGIN` — allowed browser origin for CORS.
- `NEXT_PUBLIC_API_PROXY_TARGET` — API origin used by the Next.js rewrite.
- `EXPOSE_OTP=false` in production.
- Provider keys (`AFRICASTALKING_*`, `MPESA_*`, `OPENAI_*`, `RESEND_API_KEY`) are optional. Without them the app uses console SMS/email, simulated payments and rule-based AI so the product remains usable.

## Scripts

```bash
npm run dev                 # web + API in watch mode
npm run build               # build API then web
npm run start               # start both production builds
npm run typecheck           # backend and web TypeScript
npm test                    # backend unit tests + docs compliance
npm run test:e2e            # Playwright smoke tests (web)
npm run prisma:generate     # generate Prisma client
npm run db:deploy           # apply committed migrations
npm run db:seed             # seed demo data
npm run docker:up           # docker compose up --build
npm run docker:down         # docker compose down
```

For Playwright locally, either install Chromium (`npx playwright install chromium`) or use an installed Chrome:

```bash
# PowerShell
$env:PLAYWRIGHT_CHANNEL='chrome'; npm run test:e2e
```

## API overview

All routes are under `/api`. Authentication uses HttpOnly cookies, so browser clients do not need to store tokens.

- `POST /auth/register`, `POST /auth/verify-otp`, `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`
- `GET /auth/me`, `POST /auth/mfa/setup`, `POST /auth/mfa/enable`, `POST /auth/mfa/disable`
- `GET /system/capabilities` — machine-readable live/simulated/manual/unavailable register
- `GET /climatepulse/outlook` — hazard screening with evidence and uncertainty
- `GET /climateshield/crop-advice`, `GET /climateshield/profile`
- `GET /climategov/food-security/outlook` — county ranking from tenant records, or `insufficient_data`
- `GET /climateinsurance/drought-risk` — purpose-limited screening, not underwriting
- `GET /climatefinance/credit-score` — indicative indicator, not a lender decision
- `GET /climatecarbon/verification-summary`, `POST /climatecarbon/credits/:id/register`
- `GET /climatemarket/pricing` — asking prices, explicitly not transaction prices
- `GET /integrations/weather?county=Nakuru`, `POST /integrations/ai/advise`, `GET /integrations/status`
- Twelve module namespaces, for example `GET/POST /climatepulse/alerts`, `/climateshield/farms`, `/climatemarket/listings`
- `POST /system/contact`, `POST /system/demo-requests`, `POST /system/analytics/events`, `POST /system/consent`
- Operator routes: `GET /system/summary`, `GET /system/audit-logs`, `GET /system/export?entity=farmers`
- `GET /health`, `GET /ready`

OpenAPI is generated at `/api/docs` and a static copy lives in [`docs/openapi.yaml`](docs/openapi.yaml).

## Security and privacy

- Tenant isolation is enforced server-side, not by trusting request bodies.
- Role-based access control protects operator routes and exports.
- Passwords are bcrypt-hashed; refresh tokens rotate; TOTP MFA is available.
- The web app ships CSP, HSTS, frame denial, MIME sniffing protection and a strict referrer policy.
- Analytics is opt-in and queued writes stay on the device until they sync.
- Read [`apps/web/src/app/privacy/page.tsx`](apps/web/src/app/privacy/page.tsx), [`terms`](apps/web/src/app/terms/page.tsx) and [`security`](apps/web/src/app/security/page.tsx).

Report vulnerabilities to `security@climateos.africa`. Do not access other tenants' data or disrupt the service.

## Production checklist

See [`docs/production-readiness.md`](docs/production-readiness.md) for the full verified checklist, including deployment, secrets, database, observability, accessibility, PWA, legal and go-live steps.

## Deployment notes

1. Provision PostgreSQL with backups and a restricted database user.
2. Build and push the API and web images from their Dockerfiles, or deploy `backend/dist` and the Next.js build.
3. Set `COOKIE_SECURE=true`, real JWT secrets, `WEB_ORIGIN`, `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_API_PROXY_TARGET`.
4. Run `prisma migrate deploy` before starting the API. Do not use `migrate dev` in production.
5. Put the web app and API behind one HTTPS domain (or configure CORS and cookie domain deliberately).
6. Configure a real SMS provider, payment credentials and an AI key if those features are sold.
7. Run the Playwright suite and a manual accessibility pass on the release candidate.
8. Have counsel review the privacy policy, terms, DPAs and any lending/insurance disclosures before launch.

## License

Proprietary. All rights reserved unless a separate written agreement says otherwise.
