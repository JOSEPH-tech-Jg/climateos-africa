# ClimateOS Africa — Vision Alignment

**Source vision:** [`climateos africa logic.txt`](../climateos%20africa%20logic.txt)
**Register date:** 9 December 2026
**Machine-readable endpoint:** `GET /api/vision/alignment`

## The honest verdict

The program **does not match the vision document 100%**, and no code change can
make it do so by itself. That is not a defect in the repository; it is a limit
of what software can assert without external evidence.

The vision makes four different kinds of claim, and they have different
evidentiary requirements:

1. **Workflow claims** ("a farmer can record a farm") — closable in this
   repository. These are implemented.
2. **Computation claims** ("produce a 90-day outlook", "rank crops", "estimate
   price direction") — closable with real data. These are implemented and
   labelled **unvalidated**.
3. **Verification claims** ("verify trees from satellites", "query a carbon
   registry", "confirm a loss") — require credentials, imagery, partner APIs
   and independent review. **External requirement.**
4. **Outcome and scale claims** ("5 million farmers", "20 countries",
   "99.99% accuracy", "measured income") — require a real user base, a
   production deployment and an independent study. **Not claimed.**

The table below is the truth. A function marked *implemented* means it returns
a real, reproducible result from data in this environment. It does **not** mean
it has been validated for operational or financial use.

## Claim-by-claim alignment

| Vision statement | What this build does | Status | Honest limitation |
| --- | --- | --- | --- |
| "ClimateOS attacks the entire chain" | All 12 modules and all 6 stakeholder roles exist as working routes and APIs | **Implemented (workflow)** | Integration across modules is real at the record level, not a single causal engine |
| "Detect risks" | Live Open-Meteo forecast; drought, flood, heat and crop-stress screening | **Implemented** | Rule-based screening, not a validated hazard model |
| "Analyze risks" | Drivers, scores, uncertainty and stored prediction records | **Implemented** | No independent calibration or evaluation report |
| "Warn stakeholders" | Alerts with severity, acknowledgement and delivery outbox | **Implemented** | SMS/email are simulated unless keys are configured |
| "Coordinate responses" | Emergency plans, resource allocations, humanitarian targets | **Implemented (records)** | No optimisation, dispatch or allocation engine |
| "Identify drought **90 days earlier**" | `GET /api/vision/seasonal-outlook`: 5-year archive frequency for the next 90-day window, plus 16-day forecast anomaly | **Implemented (unvalidated)** | Empirical frequency, not a deterministic forecast; low skill beyond 16 days; no accuracy study |
| "Government acts early; food reserves positioned" | County food-security outlook and weather-adjusted forecast | **Partial** | Requires tenant assessments; no official government feed, reserve model or deployment |
| "Predict food shortages" | 60% stored assessment + 40% seasonal drought probability | **Implemented (unvalidated)** | A weather signal is not a food-security classification |
| "Optimize budgets; allocate resources" | Resource allocation records | **Partial** | No budget optimiser; records only |
| "Monitor environmental health; track climate projects; measure national resilience" | National climate/risk dashboards, project and county resilience records | **Partial** | Tenant-entered; no national measurement programme |
| "NGOs instantly know where hunger is rising" | County planning records and outlooks | **Partial** | No real-time hunger feed, targeting optimiser or impact study |
| "Plant **sorghum instead of maize**" | `GET /api/vision/crop-recommendation`: water-balance ranking of 10 crops; returns an explicit switch when the margin is ≥ 5 points | **Implemented (unvalidated)** | Not agronomist-reviewed, no soil test, seed catalogue, input price or trial-plot validation |
| "Drought risk rising" | Live forecast plus alert records | **Implemented** | Forecast and rule-based trigger; not an official warning |
| "Prices expected to increase next month" | `GET /api/vision/price-forecast`: linear trend on monthly median asking prices | **Implemented (unvalidated)** | Asking prices, not transactions; sparse history returns `insufficient_data` |
| "You're eligible for financing" | Composite credit assessment: repayment, historical yield, water, climate and market factors | **Implemented (indicator only)** | Not a lender decision; missing factors are reported, not invented; no fairness testing |
| "Insurance payout approved" | `GET /api/vision/claims/:id/assessment`: rainfall-deficit, excess-rainfall or heat trigger against observed weather and climatology | **Partial** | Weather trigger is real; satellite/assessor verification and automated settlement are not connected; payout is simulated |
| Banks see "farm quality, historical yield, water risk, climate risk, market risk" | All five factors computed where records exist | **Implemented (with records)** | Historical yield requires the new `YieldRecord`; no bureau, cash-flow or validated repayment model |
| Insurers "automate weather verification, satellite verification, risk calculations" | Weather trigger and risk calculations | **Partial** | Satellite verification is **unavailable**; no insurer ledger or automated adjudication |
| Corporations "predict future production, production risks, regional shortages" | Market orders plus county food-security forecast | **Partial** | No production-forecast model and no verified supply-chain feed |
| Investors see "carbon stored, trees planted, farms impacted, food produced, water restored" | `GET /api/vision/impact` computes each total from records and flags whether it is measured | **Implemented (record-derived)** | No independent audit; food produced requires harvest records; not a causal outcome study |
| Carbon markets use "satellites, AI, monitoring tools" to prove trees and carbon | Internal MRV records; manual registry IDs; tree and measurement records | **External requirement** | No satellite imagery pipeline, registry API or independent audit |
| "Operate across an entire continent" | Multi-tenant schema and country fields | **External requirement** | One demo tenant in Kenya; 20 countries is a future target |
| "5 million farmers" | Demo tenant only | **Future target** | No audited user count |
| "99.99% predictive accuracy" | Not claimed anywhere | **Not claimed** | No universal accuracy metric exists; the claim is rejected |
| "99.99% service availability" | Health and readiness endpoints; no SLO history | **Not verified** | No production monitoring period |

## What "100%" would actually require

To move every row to **Verified**, the project would need all of the following,
none of which can be produced by writing code alone:

1. **Model validation** — time-separated, geographically representative
   evaluation with a documented baseline, calibration, uncertainty and
   subgroup performance for each hazard, crop and credit model.
2. **Official data agreements** — a national meteorological/hydrology feed and
   authority-approved county data.
3. **Satellite/Earth-observation access** — Sentinel Hub, Copernicus or
   equivalent credentials, an imagery pipeline, cloud masking, and a validated
   biomass/NDVI method.
4. **Registry and audit** — a carbon registry API and an independent third-party
   audit process.
5. **Licensed finance and insurance** — partner authorisation, product terms,
   disclosures, consent, fairness/adverse-impact testing, audited decisions and
   reconciled settlement.
6. **Outcome measurement** — a farmer income study and an independent impact
   evaluation with a credible baseline.
7. **Operational scale** — production SLOs, incident history, support and
   country-by-country operational acceptance for five million farmers and
   twenty countries.
8. **Legal and security review** — privacy/DPAs, penetration test,
   accessibility audit and regulator review.

Until those exist, the correct external description is:

> ClimateOS is a working, honestly-labelled decision-support platform. It
> implements the full workflow shape of the vision and real, unvalidated
> calculations for the vision's analytical promises. It is not a validated
> prediction system, a licensed financial provider, a carbon registry, or a
> continental deployment.

## Reproduce this assessment

```bash
curl -s http://localhost:4000/api/vision/alignment | jq
curl -s http://localhost:4000/api/system/capabilities | jq
curl -s "http://localhost:4000/api/vision/seasonal-outlook?county=Nakuru&horizonDays=90" | jq
curl -s "http://localhost:4000/api/vision/crop-recommendation?county=Turkana&crop=Maize" | jq
curl -s "http://localhost:4000/api/vision/price-forecast?commodity=Maize" | jq
curl -s http://localhost:4000/api/vision/impact | jq
```
