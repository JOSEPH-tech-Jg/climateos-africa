# Insurer role — UI/UX verification

Demo account: `insurer@climateos.africa` / `InsurerDemo2026!`
Landing page: `/climateinsurance`
Result: **PASS — 4 checks, 0 console errors**
Mobile check: 390×844, no horizontal scroll

## What the insurer sees

The insurer lands on ClimateInsurance, where policies and claims are recorded. The page makes
it clear that underwriting stays with the insurer. Shortcuts lead to insurance records, the
forecast view, and the capability register so trigger provenance can be checked.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Demo selector fills insurer credentials | PASS | `insurer@climateos.africa` prefilled |
| Sign-in reaches `/climateinsurance` | PASS | Insurance overview loaded |
| Shortcut pages load | PASS | Insurance records, forecast, status |
| Mobile layout | PASS | No horizontal scroll at 390 px |

## UI changes that matter here

- Trigger and forecast data carry data-mode notices so they are not mistaken for settled claims.
- Policy/claim tables use mobile record cards instead of horizontal scrolling.
- Role-aware permission mirroring avoids write buttons that the API would reject.

## Screenshots

- [Insurer landing](../screenshots/role-insurer-landing.jpg)
- [Mobile insurance view](../screenshots/role-insurer-mobile.jpg)
- [Insurance records](../screenshots/role-insurer-climatefinance-insurance.jpg)
- [Forecast records](../screenshots/role-insurer-climatepulse-forecast.jpg)

## Notes and limits

- Claims and payouts are not asserted as live or settled.
- Weather triggers are shown with their data provenance and limitations.
