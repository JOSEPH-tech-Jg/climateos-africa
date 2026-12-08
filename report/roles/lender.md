# Lender role — UI/UX verification

Demo account: `lender@climateos.africa` / `LenderDemo2026!`
Landing page: `/climatefinance`
Result: **PASS — 4 checks, 0 console errors**
Mobile check: 390×844, no horizontal scroll

## What the lender sees

The lender lands on ClimateFinance, which records loans, applications, and portfolio activity.
The page states clearly that settlement stays with licensed partners. Shortcuts lead to loan
records, the indicative credit indicator, and transactions.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Demo selector fills lender credentials | PASS | `lender@climateos.africa` prefilled |
| Sign-in reaches `/climatefinance` | PASS | Finance overview loaded |
| Shortcut pages load | PASS | Loans, credit score, transactions |
| Mobile layout | PASS | No horizontal scroll at 390 px |

## UI changes that matter here

- Loan and transaction tables collapse into labelled cards on mobile.
- Write permissions are role-aware, so the lender sees only actions the API will accept.
- Empty datasets show an explicit empty state rather than a blank panel.

## Screenshots

- [Lender landing](../screenshots/role-lender-landing.jpg)
- [Mobile finance view](../screenshots/role-lender-mobile.jpg)
- [Loan records](../screenshots/role-lender-climatefinance-loans.jpg)
- [Credit indicator](../screenshots/role-lender-climatefinance-credit-score.jpg)

## Notes and limits

- The credit indicator is explicitly described as indicative, not a lending decision.
- No disbursement or settlement is asserted as live.
