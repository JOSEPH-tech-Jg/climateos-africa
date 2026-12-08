# Carbon buyer role — UI/UX verification

Demo account: `carbon@climateos.africa` / `CarbonDemo2026!`
Landing page: `/climatecarbon`
Result: **PASS — 4 checks, 0 console errors**
Mobile check: 390×844, no horizontal scroll

## What the carbon buyer sees

The carbon buyer lands on ClimateCarbon. The page's framing is deliberately cautious —
restoration should be measured before it is claimed. Shortcuts lead to the carbon market,
project records, and measurement verification.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Demo selector fills carbon-buyer credentials | PASS | `carbon@climateos.africa` prefilled |
| Sign-in reaches `/climatecarbon` | PASS | Carbon overview loaded |
| Shortcut pages load | PASS | Carbon market, projects, verification |
| Mobile layout | PASS | No horizontal scroll at 390 px |

## UI changes that matter here

- Measurement/verification pages distinguish recorded measurements from verified credits.
- Market and project tables render as readable cards on mobile.
- The shared status register is only one tap away for checking what is verifiable today.

## Screenshots

- [Carbon buyer landing](../screenshots/role-carbon-buyer-landing.jpg)
- [Mobile carbon view](../screenshots/role-carbon-buyer-mobile.jpg)
- [Carbon market](../screenshots/role-carbon-buyer-climatecarbon-carbon-market.jpg)
- [Carbon projects](../screenshots/role-carbon-buyer-climatecarbon-carbon-projects.jpg)

## Notes and limits

- Listed credits are records in the demo tenant, not verified saleable offsets.
- No claim is made that credits have been independently certified or sold.
