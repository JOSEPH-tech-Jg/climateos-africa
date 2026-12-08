# ClimateOS Africa — overall UI/UX report

Date: 8 December 2026
Scope: public pages, sign-in/registration, module pages, capability status, admin console,
and all nine demo roles.

## 1. Goal

Make the product presentable and comfortable for users of all ages, easy to navigate on a
phone or desktop, and honest about what the system can and cannot do. The existing "Living
Land" visual identity (dark palette, Fraunces/Inter, illustrated scenes) was kept; the work
focused on usability, consistency, and access rather than a redesign.

## 2. Method

- Ran the web production build and the live API locally against the seeded demo tenant.
- Used Playwright/Chrome to exercise each demo role at desktop `1440×900` and mobile
  `390×844`.
- Audited 22 representative routes at both widths for overflow, horizontal scroll, headings,
  tap-target size, and console errors.
- Captured screenshots for the report (`report/screenshots/`).
- Cross-checked actions against the API role rules so the interface does not offer actions the
  server will reject.

## 3. What was improved

### Navigation and orientation

- Added a consistent `PageHeader` with a home link, `Status`, `Sign in`, and an always-available
  **Modules** menu on indexable/standalone pages.
- Added breadcrumbs to module pages, module sub-pages, capability status, and the admin
  console, so every screen has a visible way back.
- Fixed the scene header so the product name is no longer truncated on narrow screens.
- The `Modules` menu is keyboard/summary-based, works without JavaScript-heavy menus, and is
  available on mobile and desktop.
- The signed-in home now shows a role-aware **Your desk** card with the four most useful
  destinations for that role, a status link, and sign-out.
- Post-login redirect now sends each role to its own home instead of always to `/`.

### Sign-in and registration

- Rebuilt `/login` with a nine-role demo selector that fills the correct demo credentials.
- Added password visibility controls, remembered identifier, optional MFA disclosure, and a
  clear sandbox/demo-data warning.
- Added role-aware redirect after successful login.
- Registration now shows a password visibility toggle, consistent checkbox styling, and direct
  links to the terms and privacy policy.
- Sign-in/registration pages state that demo accounts use shared sandbox data and must not
  contain real personal data.

### Readability and data presentation

- Rebuilt `/status` as a readable capability register with an on-page index, summary chips,
  mobile cards, and desktop tables for services and claims.
- Data-mode badges (`available`, `simulated`, `manual`, `unavailable`) are used consistently,
  and the honesty rule is stated on the page.
- Mobile versions of data tables now render as labelled record cards instead of forcing
  sideways scrolling. Desktop keeps the table layout.
- Status and module pages show explicit loading, empty, and error states with a retry action.
- Long module and admin tables keep readable column labels and truncate safely.

### Permissions reflected in the interface

- Added a client-side mirror of the API write-role map (`lib/roles.ts`).
- Modules where the signed-in role cannot write now show **"Your role has read-only access to
  this module."** and hide the add-record button.
- This fixes a real dead end found during testing: the farmer account could see **Add record**
  on ClimatePulse alerts, but the API correctly returned `Forbidden resource`. Farmers can
  still add farm records in ClimateShield, which is the action their role allows.
- The module drawer now reflects the actual signed-in user, offers sign-out, and only shows the
  admin console entry for operator roles.

### Consent and general polish

- Replaced the large blocking consent dialog with a compact, non-blocking bottom banner with
  **Accept**, **Essential only**, close, and a privacy link. The choice is persisted and sent to
  the consent endpoint.
- Improved body background depth, disabled-button styling, focus outlines, and native
  details/summary markers.
- Mobile form inputs use a 16 px base size to prevent iOS zoom on focus.
- Small interactive targets in breadcrumbs, status anchors, and the module menu were enlarged
  toward the 40–44 px target.
- Added a `Sign in` link to the products page so public visitors are not stranded.

## 4. Verification results

Role checks (full detail in `role-test-results.json`):

| Role | Checks | Result | Console errors |
| --- | ---: | --- | ---: |
| Farmer | 6 | PASS | 0 |
| Admin | 6 | PASS | 0 |
| County | 4 | PASS | 0 |
| NGO | 4 | PASS | 0 |
| Lender | 4 | PASS | 0 |
| Insurer | 4 | PASS | 0 |
| Carbon buyer | 4 | PASS | 0 |
| Agribusiness | 4 | PASS | 0 |
| Carbon verifier | 4 | PASS | 0 |

Layout audit: 22 routes × 2 viewports = 44 checks.

- Content overflow: **0** audited routes.
- Page-level horizontal scroll: **0** audited routes.
- Missing `h1`: **0** audited routes.

Supporting suites:

- Backend: 7 suites, 34 tests passed.
- Docs/interaction compliance: 53 passed, 0 failed.
- Web end-to-end: 9 passed, including live farmer sign-in and admin CSV export.

Notable functional confirmations:

- Farmer can create a farm record in ClimateShield.
- Farmer cannot create a ClimatePulse alert; the UI now explains the read-only state instead of
  showing a failing form.
- Admin can load the tenant summary, open the audit trail, and download
  `climateos-farmers.csv`.
- Admin can reach other modules from the Modules menu.
- Every role reaches its intended landing page after sign-in.

## 5. Known gaps and risks

1. **Runtime infrastructure:** Docker/Compose/Kubernetes verification was unavailable in this
   environment. This report covers the web/API runtime only.
2. **Simulated/manual data:** Some integrations and outcomes remain simulated or manual. They
   are labelled in the capability register and on the module notices; they should not be read as
   measured production results.
3. **Notifications and settlement:** Email/SMS delivery and financial settlement are not
   asserted as live.
4. **Content depth:** Empty tables mean no records exist for the tenant; they do not prove the
   absence of real-world risk or opportunity.

## 6. Recommendations for the next pass

- Add a single "start here" onboarding tour for first-time farmers using the role desk.
- Extend role-aware read-only messaging to any future write endpoints automatically from the
  backend role constants.
- Add real end-to-end tests for the two-factor and password-reset flows once delivery is live.
- Re-run the mobile card/table audit whenever a new table is added.
- Keep demo credentials out of any production build or public deployment.
