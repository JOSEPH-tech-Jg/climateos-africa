# NGO role — UI/UX verification

Demo account: `ngo@climateos.africa` / `NgoDemo2026!`
Landing page: `/climatecommunity`
Result: **PASS — 4 checks, 0 console errors**
Mobile check: 390×844, no horizontal scroll

## What the NGO user sees

The NGO user lands on ClimateCommunity, where cooperatives, courses, and jobs are recorded for
the tenant. Shortcuts connect the community view to farmer plots, early warnings, and the
capability register.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Demo selector fills NGO credentials | PASS | `ngo@climateos.africa` prefilled |
| Sign-in reaches `/climatecommunity` | PASS | Community page loaded |
| Shortcut pages load | PASS | ClimateShield, ClimatePulse, status |
| Mobile layout | PASS | No horizontal scroll at 390 px |

## UI changes that matter here

- The community module now has breadcrumbs, a stable header, and a module sub-navigation.
- Empty states explain that no records exist rather than implying that no programmes exist.
- Data-mode notices keep community-facing material separate from measured climate evidence.

## Screenshots

- [NGO landing](../screenshots/role-ngo-landing.jpg)
- [Mobile community view](../screenshots/role-ngo-mobile.jpg)
- [ClimateShield](../screenshots/role-ngo-climateshield.jpg)
- [ClimatePulse](../screenshots/role-ngo-climatepulse.jpg)

## Notes and limits

- Community content is tenant-scoped demo data.
- The page does not claim that courses or programmes were externally accredited.
