# ClimateOS Africa — UI/UX and role verification report

Generated: 8 December 2026

This folder contains the UI/UX review, per-role verification notes, raw test results, and
screenshots from a locally running build of ClimateOS Africa.

## What is in this folder

| Path | Contents |
| --- | --- |
| [`scenario-demo.md`](scenario-demo.md) | End-to-end farmer scenario across all 12 modules: records, climate shock, insurance, catastrophe claim, compensation, recovery |
| [`scenario-run.json`](scenario-run.json) | Machine-readable scenario evidence: 188 API calls, 82 writes, role sessions, timeline, record IDs, wallet before/after |
| [`ui-ux-report.md`](ui-ux-report.md) | Overall UI/UX findings, fixes, and verification results |
| [`roles/`](roles/) | One report per demo role (9 roles) |
| [`role-test-results.json`](role-test-results.json) | Raw machine-readable role test output |
| [`screenshots/`](screenshots/) | `.jpg` screenshots of guest pages, every signed-in role, and the 26 scenario screenshots |

## Scenario demo (all 12 modules)

[`scenario-demo.md`](scenario-demo.md) follows one farmer through a complete
climate-shock-to-recovery journey:

1. Wanjiku Kamau registers a 5 ha mixed farm with maize, beans, vegetables,
   poultry and fodder fields, plus cattle, goat and poultry records.
2. Nakuru County records a dry spell and heat wave; ClimatePulse issues drought,
   heat-stress and water-shortage alerts.
3. The farmer applies for a KES 390,000 multi-peril bundle and the insurer demo
   role records active cover.
4. A hail/flood catastrophe destroys maize and kills cattle. Claims are filed and
   the insurer demo role records payment/approval.
5. KES 200,000 compensation is posted to the recorded wallet and KES 55,000 is
   disbursed for replanting inputs (balance 17,500 → 162,500).
6. The farmer recovers through market, logistics, water, carbon, community,
   county response and a cross-module AI advisory.

Every step is labelled. Insurance decisions and settlement are **simulated** and
not connected to a real insurer ledger, bank, M-Pesa or carbon registry. The farm
and module records themselves are real records in the running demo tenant.

The 26 scenario screenshots are named `screenshots/scenario-*.jpg`.

## Verification environment

- Web app: production build served on `http://localhost:3020`
- API: NestJS API on `http://localhost:4000/api`, health status `ok`
- Database: temporary local PostgreSQL cluster (port 5434) seeded with the demo tenant
- Browser automation: Playwright with installed Chrome at desktop `1440×900` and mobile `390×844`
- Data: seeded demo/sandbox data only. No production or personal data was used.

## Result summary

| Role | Demo account | Landing page | Result |
| --- | --- | --- | --- |
| Farmer | `farmer@climateos.africa` | `/` | PASS (6 checks) |
| Admin | `admin@climateos.africa` | `/admin` | PASS (6 checks) |
| County government | `county@climateos.africa` | `/climategov` | PASS (4 checks) |
| NGO | `ngo@climateos.africa` | `/climatecommunity` | PASS (4 checks) |
| Lender | `lender@climateos.africa` | `/climatefinance` | PASS (4 checks) |
| Insurer | `insurer@climateos.africa` | `/climateinsurance` | PASS (4 checks) |
| Carbon buyer | `carbon@climateos.africa` | `/climatecarbon` | PASS (4 checks) |
| Agribusiness | `agri@climateos.africa` | `/climatemarket` | PASS (4 checks) |
| Carbon verifier | `verifier@climateos.africa` | `/climatecarbon/verification` | PASS (4 checks) |

All 9 roles passed their checks with **zero uncaught console errors** and **no horizontal
scrolling at 390 px**.

A separate automated layout audit loaded 22 routes at both mobile and desktop widths
(44 route/viewport combinations). Every audited route reported:

- no content overflow beyond the viewport,
- no page-level horizontal scroll,
- a visible `h1` heading.

Supporting automated checks also passed:

- backend unit tests: 34 passed across 7 suites,
- docs/interaction compliance: 53 passed, 0 failed,
- web end-to-end tests: 9 passed (live API sign-in, admin export, public pages,
  module records, registration fields).

## What was tested per role

For every role the automation:

1. opened the sign-in page,
2. chose the role in the demo-account selector and confirmed the credentials were filled,
3. signed in and confirmed the role landed on the expected home page with a heading,
4. opened the role's shortcut pages from the role desk/assigned links,
5. loaded the role home at `390×844` and checked horizontal overflow.

The farmer run additionally created a farm record and confirmed the alert module is
correctly read-only for that role. The admin run downloaded a tenant CSV export and used the
Modules menu to navigate.

## Honesty note

This report describes interface behaviour and data provenance exactly as observed in the
sandbox. It does **not** claim production validation, measured climate outcomes, or real
financial/carbon transactions. Pages label data as live, simulated, manual, or unavailable,
and the capability register at `/status` remains the source of truth for what the platform
can currently do.

Known limitations:

- Docker/Compose/Kubernetes runtime checks were not possible in this environment.
- Some integration modes are simulated or manual; this is disclosed in the product and in
  the capability register rather than presented as live.
- Email/SMS delivery and payment settlement are not asserted as live.

## Screenshot guide

Guest pages:

- `screenshots/guest-home-desktop.jpg`, `screenshots/guest-home-mobile.jpg`
- `screenshots/guest-status-desktop.jpg`, `screenshots/guest-status-mobile.jpg`
- `screenshots/guest-products-desktop.jpg`, `screenshots/guest-products-mobile.jpg`

Shared UI fixes:

- `screenshots/ui-consent-banner-mobile.jpg`
- `screenshots/ui-login-demo-desktop.jpg`, `screenshots/ui-login-demo-mobile.jpg`
- `screenshots/ui-modules-menu-desktop.jpg`, `screenshots/ui-modules-menu-mobile.jpg`
- `screenshots/ui-home-signed-in-farmer.jpg`

Each role also has a landing, mobile, and shortcut-page screenshots named
`role-<role>-*.jpg`.
