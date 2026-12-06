# ClimateOS Africa — Production Readiness

Verified on **6 December 2026** against the current `main` working tree. A checked box means the item is implemented **and** was verified by a build, test, live API call or direct inspection. Items that depend on credentials, legal review or infrastructure outside the repository are listed separately and must be completed by the operator before launch.

## 1. Product and experience

- [x] All 12 module routes exist and render: ClimatePulse, ClimateShield, ClimateLivestock, ClimateFinance, ClimateInsurance, ClimateCarbon, ClimateMarket, ClimateLogistics, ClimateWater, ClimateGov, ClimateCommunity, ClimateAI.
- [x] Living Land tokens, four scene palettes, `<LivingLand />`, `<SeasonRibbon />`, `<MomentPanel />` and `<VoiceOrb />` are preserved.
- [x] Mobile-first layout at 390 × 844; scene, cards, tables and forms are responsive.
- [x] EN/Kiswahili switcher persists the choice and translates navigation, home moment copy, weather labels and key actions.
- [x] Kiswahili text-to-speech is available on advice cards and live weather advice.
- [x] Ctrl/Cmd + K opens the Ask ClimateAI prompt; Escape closes it.
- [x] Skip link, focus styles, reduced-motion handling and 44 px+ targets are retained.
- [x] Offline banner appears only when the connection drops and shows the queued-write count.
- [x] Quiet admin console at `/admin` shows tenant summary, audit events and CSV exports for operators only.
- [x] Home page shows real Open-Meteo weather for the signed-in farmer's county (with a graceful synthetic fallback).
- [x] Module pages show live tenant records and create forms; all previously dead buttons now scroll to the live data section.
- [x] Contact and request-demo forms write to the API with success and error states.
- [x] Login supports email or phone, optional TOTP MFA and HttpOnly cookie sessions.
- [x] Registration collects name, phone, email, password, county, crop, farm size, language and consent, then verifies a six-digit OTP.
- [x] Fake localStorage-only login and registration were removed; auth now goes through the real API.
- [x] Fake module actions and hard-coded "accept loan" claims were replaced with navigation or generic guidance.

## 2. Front end engineering

- [x] Next.js 16 App Router builds successfully (`npm run build --workspace=apps/web`).
- [x] TypeScript passes (`npx tsc -p apps/web/tsconfig.json --noEmit`).
- [x] Same-origin `/api` proxy configured in `next.config.js`; `NEXT_PUBLIC_API_URL` remains an override.
- [x] API client (`lib/api.ts`), `useApi`, auth provider, i18n provider, consent and analytics helpers are in place.
- [x] Security headers: CSP, HSTS, frame denial, MIME sniffing protection, strict referrer policy and permissions policy.
- [x] PWA: `app/manifest.ts`, `app/robots.ts`, `app/sitemap.ts`, `public/sw.js`, offline page and generated icons.
- [x] Service worker uses network-first navigation with offline fallback and cache-first static assets; API responses are never cached.
- [x] Metadata, viewport, theme colour, Apple web app metadata and canonical URL configured in `app/layout.tsx`.
- [x] No mojibake or replacement characters remain in `apps/web/src`, `backend/src` or `docs` (scanned programmatically).
- [x] Playwright smoke suite covers home, weather, i18n, skip link, Ctrl+K, manifest, robots, sitemap, offline page, admin gate, live module data and registration fields.

## 3. Back end and data

- [x] NestJS API builds and starts on port 4000 (`/api/health`, `/api/ready`).
- [x] Prisma schema covers ~70 models across auth, farms, climate, finance, insurance, carbon, market, livestock, logistics, water, government, community, notifications, audit, contact/demo, analytics and consent.
- [x] Migrations are source-controlled and apply cleanly (`202612060001_init`, `202612060002_rls`).
- [x] Idempotent seed creates the demo tenant, farmer/admin/county users and module data.
- [x] Registration, OTP verification, login, refresh rotation, logout, forgot/reset password and MFA are implemented.
- [x] Tenant ID comes from the JWT, not the request body; cross-tenant body injection is blocked.
- [x] Row-level security policies are installed as a second layer.
- [x] Role-based access control: a farmer receives 403 on `/api/system/audit-logs`.
- [x] All 12 controllers use `@Tenant()` and `SanitizeRecordPipe`; modules no longer create shadow Prisma clients.
- [x] Validation pipe, global exception filter, audit interceptor and throttling are registered.
- [x] Backend unit tests pass (16 tests).
- [x] Live API smoke test passed: health, ready, real Open-Meteo weather, login, `/auth/me`, alerts/farms/listings reads, alert create, AI rules advice, RBAC 403, tenant override blocked, logout.
- [x] Module create + list smoke test passed for all 12 modules (ClimatePulse alerts, ClimateShield farms, ClimateFinance loans, ClimateCarbon projects, ClimateMarket listings, ClimateLivestock animals, ClimateInsurance crop policies, ClimateLogistics truck bookings, ClimateWater risk analyses, ClimateGov county score, ClimateCommunity cooperatives, ClimateAI models + `predict/crop-recommendation`), every write stamped with the caller's tenant.

## 4. Integrations

- [x] Open-Meteo weather adapter is keyless and live; synthetic fallback exists.
- [x] AI advice uses an OpenAI-compatible endpoint when `OPENAI_API_KEY` is set and rule-based advice otherwise.
- [x] SMS adapter supports Africa's Talking and falls back to a console outbox.
- [x] M-Pesa Daraja STK push is implemented and simulated when unconfigured.
- [x] Email adapter supports Resend and falls back to console logging.
- [x] `GET /integrations/status` reports which provider is active without exposing keys.
- [x] Provider keys are server-side only and never shipped to the browser.

## 5. PWA and offline behaviour

- [x] Manifest is installable with 192/512/maskable icons and app shortcuts.
- [x] Service worker is production-only and scoped to `/`.
- [x] Offline page is cached and served when navigation fails.
- [x] Analytics events queue while offline and flush on reconnect.
- [x] Module create forms queue writes while offline and show a clear "saved offline" state.
- [x] Queue replays on `online`; 4xx payloads are dropped so a bad record cannot block the queue.
- [x] Offline banner announces the queue size and clears when the connection returns.

## 6. Security and privacy

- [x] bcrypt password hashing; rotating refresh tokens; TOTP MFA.
- [x] HttpOnly, SameSite cookies; `COOKIE_SECURE` enforced for production.
- [x] Helmet, compression, CORS allow-list and rate limiting.
- [x] Swagger is available at `/api/docs` (disable or protect it in a public deployment if required).
- [x] Consent banner stores the choice and records it through `/system/consent`.
- [x] Analytics is opt-in; no events are sent before consent.
- [x] Privacy policy, terms of service and security pages exist at `/privacy`, `/terms` and `/security`.
- [x] Vulnerability reporting address and operational security notes are published.
- [ ] **Operator action:** have counsel review the privacy policy, terms, DPAs, lending/insurance disclosures and cross-border transfer language for each launch country.
- [ ] **Operator action:** complete a penetration test and remediate findings before handling real financial data at scale.
- [ ] **Operator action:** configure a real SMS sender ID, payment credentials and AI key; set `EXPOSE_OTP=false`.

## 7. Deployment and operations

- [x] Root workspace scripts exist for dev, build, start, typecheck, test, e2e, Prisma and Docker.
- [x] Multi-stage Dockerfiles exist for API and web; `docker-compose.yml` defines PostgreSQL, API and web.
- [x] `.env.example` files document every variable.
- [x] CI workflow runs install, Prisma generate, typecheck, backend build/test, docs tests, web build and a Playwright job with PostgreSQL, migrations and seed.
- [x] `prisma migrate deploy` is the documented production migration command.
- [x] `/api/health` and `/api/ready` expose liveness and database readiness without secrets.
- [ ] **Operator action:** verify `docker compose up --build` on a machine with a running Docker engine. The local Docker daemon was unavailable during this verification pass; the CI workflow is the fallback gate.
- [ ] **Operator action:** provision managed PostgreSQL with encrypted backups, restore tests and a least-privilege user.
- [ ] **Operator action:** add uptime monitoring, error tracking (`SENTRY_DSN`), log aggregation and alerting.
- [ ] **Operator action:** set a real domain, TLS certificate, `NEXT_PUBLIC_SITE_URL`, `WEB_ORIGIN`, `COOKIE_DOMAIN` and strong per-environment secrets.

## 8. Accessibility

- [x] Skip link to `#main-content` on every shell.
- [x] Visible focus rings and keyboard-operable dialogs (Escape to close).
- [x] `aria-live` announcements for season changes, form success and offline status.
- [x] Form labels are associated with inputs; error messages use `role="alert"`.
- [x] Reduced-motion media query respected by the scene and transitions.
- [x] Interactive targets are at least 44 px in the new forms and navigation.
- [ ] **Operator action:** run a screen-reader pass (NVDA/VoiceOver) and axe/Lighthouse audit on the release candidate.

## 9. Testing evidence

| Command | Result |
| --- | --- |
| `npx tsc -p apps/web/tsconfig.json --noEmit` | Pass |
| `npm run build --workspace=apps/web` | Pass, 34 routes generated |
| `npm run build --workspace=backend` | Pass |
| `npm test --workspace=backend` | Pass, 16 tests |
| `node tests/docs-compliance.test.cjs` | Pass, 53 assertions |
| `npm run test:e2e --workspace=apps/web` | Pass, 9 Playwright tests (7 public UI + 2 live API) |
| Live API smoke script | Pass (weather, auth, tenancy, RBAC, AI, logout) |

## 10. Go-live blockers (external)

These cannot be completed by code alone:

1. Legal review of privacy, terms, DPAs and financial disclosures.
2. Real provider credentials and sender/payment approvals.
3. Managed PostgreSQL, backups, monitoring and incident response.
4. Penetration test and remediation.
5. Docker/Compose verification on the target host (or a green CI e2e run).
6. Content review of county-specific advice and any regulatory claims.
7. Staff training and a support/escalation process for farmer users.

Once these are closed, the application is ready for a controlled pilot with a small farmer cohort before broad release.
