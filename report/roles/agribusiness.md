# Agribusiness role — UI/UX verification

Demo account: `agri@climateos.africa` / `AgriDemo2026!`
Landing page: `/climatemarket`
Result: **PASS — 4 checks, 0 console errors**
Mobile check: 390×844, no horizontal scroll

## What the agribusiness user sees

The agribusiness user lands on ClimateMarket, which connects produce to buyers. Prices are
labelled as asking prices, not completed transactions. Shortcuts lead to the marketplace,
pricing, contracts, and logistics.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Demo selector fills agribusiness credentials | PASS | `agri@climateos.africa` prefilled |
| Sign-in reaches `/climatemarket` | PASS | Market overview loaded |
| Shortcut pages load | PASS | Marketplace, pricing, contracts |
| Mobile layout | PASS | No horizontal scroll at 390 px |

## UI changes that matter here

- Listing and pricing tables become cards on mobile with clear labels.
- The marketplace page states that prices are asking prices, not transaction records.
- Write actions are hidden when the role cannot use them, instead of failing after submission.

## Screenshots

- [Agribusiness landing](../screenshots/role-agribusiness-landing.jpg)
- [Mobile market view](../screenshots/role-agribusiness-mobile.jpg)
- [Marketplace](../screenshots/role-agribusiness-climatemarket-marketplace.jpg)
- [Pricing](../screenshots/role-agribusiness-climatemarket-pricing.jpg)

## Notes and limits

- The marketplace is a record-keeping surface in the demo tenant; no payment or delivery is
  claimed.
- Price signals are labelled as asking prices.
