# Farmer role — UI/UX verification

Demo account: `farmer@climateos.africa` / `DemoFarmer2026!`
Landing page: `/`
Result: **PASS — 6 checks, 0 console errors**
Mobile check: 390×844, no horizontal scroll

## What the farmer sees

The home page is the farmer's scene-based dashboard. After sign-in it shows the friendly
greeting and current local conditions, then the **Your desk** card with shortcuts to weather,
crop advice, finance, and market. The sign-out and capability-status links are available from
the same card.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Demo selector fills farmer credentials | PASS | `farmer@climateos.africa` prefilled |
| Sign-in reaches `/` | PASS | Heading "Rain is holding. Your plot is at watch level." |
| Shortcut pages load | PASS | ClimatePulse, ClimateShield, ClimateFinance, ClimateMarket |
| Farmer creates a farm record | PASS | 1.5 ha farm in Nakuru saved |
| Alert module is read-only for farmers | PASS | Notice shown; no Add record button |
| Mobile layout | PASS | No horizontal scroll at 390 px |

## Fix found and verified

Before the fix, the farmer could see **Add record** on the ClimatePulse alerts table. Submitting
the form returned `Forbidden resource` because the API only allows alerts to be written by
admin/government/analyst/NGO/insurer roles. The interface now hides that button and displays:

> Your role has read-only access to this module.

The farmer's real write path — farm records in ClimateShield — works and was verified.

## Screenshots

- [Landing](../screenshots/role-farmer-landing.jpg)
- [Mobile home](../screenshots/role-farmer-mobile.jpg)
- [ClimatePulse](../screenshots/role-farmer-climatepulse.jpg)
- [ClimateShield](../screenshots/role-farmer-climateshield.jpg)
- [Farm record saved](../screenshots/role-farmer-add-record.jpg)
- [Signed-in home, full page](../screenshots/ui-home-signed-in-farmer.jpg)

## Notes and limits

- Weather guidance is labelled as rule-based guidance from forecast inputs, not an official
  warning or a validated agronomic recommendation.
- Records are limited to the signed-in demo tenant.
