# County government role — UI/UX verification

Demo account: `county@climateos.africa` / `CountyDemo2026!`
Landing page: `/climategov`
Result: **PASS — 4 checks, 0 console errors**
Mobile check: 390×844, no horizontal scroll

## What the county user sees

The county user lands on ClimateGov, the county planning and command view. The page's own copy
is careful: it presents planning records, not an official emergency declaration. Shortcuts lead
to spatial maps, forecast records, and the capability register.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Demo selector fills county credentials | PASS | `county@climateos.africa` prefilled |
| Sign-in reaches `/climategov` | PASS | County planning page loaded |
| Shortcut pages load | PASS | ClimatePulse maps, forecast, status |
| Mobile layout | PASS | No horizontal scroll at 390 px |

## UI changes that matter here

- Role-aware redirect avoids dropping a government user on the farmer scene.
- Breadcrumbs and the shared header keep the county pages connected to the rest of the product.
- Data-mode notices make the difference between forecasts, records, and official warnings
  explicit.

## Screenshots

- [County landing](../screenshots/role-county-landing.jpg)
- [Mobile county view](../screenshots/role-county-mobile.jpg)
- [Pulse maps](../screenshots/role-county-climatepulse-maps.jpg)
- [Pulse forecast](../screenshots/role-county-climatepulse-forecast.jpg)
- [Capability status](../screenshots/guest-status-desktop.jpg)

## Notes and limits

- County pages record plans and observations; they do not issue official emergency declarations.
- Forecast values must be read as forecast/record data, not measured outcomes.
