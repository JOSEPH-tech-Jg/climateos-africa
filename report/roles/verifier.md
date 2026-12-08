# Carbon verifier role — UI/UX verification

Demo account: `verifier@climateos.africa` / `VerifierDemo2026!`
Landing page: `/climatecarbon/verification`
Result: **PASS — 4 checks, 0 console errors**
Mobile check: 390×844, no horizontal scroll

## What the verifier sees

The verifier lands directly on Measurement verification, the queue of records that need
evidence before credits can trade. Shortcuts lead to the forest registry, carbon projects, and
the capability register.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Demo selector fills verifier credentials | PASS | `verifier@climateos.africa` prefilled |
| Sign-in reaches `/climatecarbon/verification` | PASS | Measurement verification loaded |
| Shortcut pages load | PASS | Forest registry, carbon projects, status |
| Mobile layout | PASS | No horizontal scroll at 390 px |

## UI changes that matter here

- The role-aware redirect takes the verifier straight to their queue instead of the public home.
- Measurement and project tables are readable as cards on a phone.
- The status page provides the evidence register and honesty rule in one place.

## Screenshots

- [Verifier landing](../screenshots/role-verifier-landing.jpg)
- [Mobile verification queue](../screenshots/role-verifier-mobile.jpg)
- [Forest registry](../screenshots/role-verifier-climatecarbon-forest-registry.jpg)
- [Carbon projects](../screenshots/role-verifier-climatecarbon-carbon-projects.jpg)

## Notes and limits

- Verification records are demo tenant data; no external certification is implied.
- The page does not claim that any credit has completed independent verification.
