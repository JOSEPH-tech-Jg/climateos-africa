# ClimateOS Africa — Claims and Evidence Register

**Status:** living register. **Last verified:** 9 December 2026.
**Governing documents:** [`clames.md`](../clames.md) (mission) and
[`CLIMATEOS_VISION_ACCEPTANCE.md`](../CLIMATEOS_VISION_ACCEPTANCE.md)
(acceptance gates). The vision document under review is
[`climateos africa logic.txt`](../climateos%20africa%20logic.txt).

The acceptance rule is simple: a requirement is complete only when its
acceptance evidence is produced and reviewed. A screen, a database table, a
computed number or a seed record is not evidence. This register states, for
each mission claim, what exists, how it was verified, and what is still
missing.

## Status vocabulary

| Status | Meaning |
| --- | --- |
| **Live** | Calls a real external provider; response carries source and timestamp. |
| **Verified in repository** | Implemented and checked by a build, test, typecheck or live API call in this environment. |
| **Available (unvalidated)** | A real computation is produced from real data, but no independent accuracy, calibration or domain review exists. The response says `validated: false`. |
| **Partial** | A real workflow exists, but a material part of the claim (model validation, settlement, independent audit) does not. |
| **Simulated** | Implemented behind a simulator with no external effect. Clearly labelled in the UI and API. |
| **Manual** | Depends on a person entering or approving data; not an official or automated feed. |
| **Unavailable** | Not connected. The product says so instead of substituting a plausible value. |
| **Future target** | A goal, not a current capability or count. |

## Machine-readable source of truth

Two endpoints expose this register:

- `GET /api/system/capabilities` — integration modes, outcomes, stakeholder
  access and mission claims. The web page `/status` renders it.
- `GET /api/vision/alignment` — a claim-by-claim map from the vision text to
  what this build computes, what is partial and what requires an external
  partner. The same table is written out in
  [`docs/vision-alignment.md`](vision-alignment.md).

If a document and a running endpoint disagree, the endpoint is what the
deployment actually claims. Fix the document.

Verification:

```bash
curl -s http://localhost:4000/api/system/capabilities
curl -s http://localhost:4000/api/vision/alignment
```

---

## 1. The five questions from the mission

### 1.1 "Which counties are likely to face food shortages in the next six months?"

- **Endpoints:** `GET /api/climategov/food-security/outlook?horizonDays=180`,
  `GET /api/vision/food-security-forecast?horizonDays=180`
- **Access:** `government`, `admin`, `analyst`, `ngo`
- **Status:** **Partial + manual + available (unvalidated).** Ranks counties
  using stored county food-security scores (60%) blended with an empirical
  seasonal drought probability (40%) from the historical archive.
- **Verified:** Live call on 9 December 2026 returned eight assessed counties
  with `weatherUsed: true`. The high-risk band changes as the seasonal window
  and stored county scores change, so no fixed ranking is quoted here.
- **What it does not do:** It is not a validated food-security forecasting
  model. If no county assessment is stored, it returns
  `status: "insufficient_data"` instead of inventing a ranking. The weather
  signal is not a food-security classification on its own.
- **Blocking evidence:** Independent model validation, an official data feed
  and authority sign-off before any result is published as a shortage
  classification.

### 1.2 "Which farmers have the lowest drought risk?"

- **Endpoints:** `GET /api/climateinsurance/drought-risk?limit=25`,
  `GET /api/vision/seasonal-outlook?county=Nakuru&horizonDays=90`
- **Access:** `insurer`, `lender`, `admin` (other finance roles get the same
  screening with farmer names masked)
- **Status:** **Partial + manual + available (unvalidated).** A county-level
  proxy plus a capped penalty for recent county alerts. The seasonal outlook
  adds a real 90-day empirical drought probability for the county.
- **Verified:** Typecheck passes; the response declares
  `purpose: "decision_support_only_not_underwriting"`, `validated: false`,
  and a `model.limitations` list. On 9 December 2026, Nakuru returned a 40%
  historical drought frequency for the next 90-day window.
- **What it does not do:** No farm-level soil, irrigation, crop-stage or
  satellite biomass data. Not calibrated, not insurer-approved, and not a
  basis for declining cover or setting a premium without human review.

### 1.3 "What crop should I plant next season?"

- **Endpoints:** `GET /api/climateshield/crop-advice?county=Nakuru&crop=Maize`,
  `GET /api/vision/crop-recommendation?county=Nakuru&crop=Maize`
- **Access:** every signed-in role (farmer-facing by design)
- **Status:** **Partial + available (unvalidated).** Returns a transparent
  water-balance ranking of ten crops, with the seasonal rainfall expectation,
  crop water need, heat limit, score and trade-offs. When the numbers support
  it, the answer is an explicit instruction, for example
  **"Plant Sorghum instead of Maize"** (Turkana) or **"Plant Millet instead of
  Maize"** (Nakuru), depending on the rainfall window.
- **Verified:** Live call on 9 December 2026 returned
  `recommendation: "switch_crop"` with a ranked list and `validated: false`.
- **What it does not do:** It is not an agronomist-validated recommendation.
  No soil test, seed catalogue, input price or market contract is connected.
  The answer says so. The farmer and a local extension officer still decide.

### 1.4 "Where should we focus aid before a crisis develops?"

- **Endpoints:** `GET /api/vision/food-security-forecast`,
  `GET /api/climateinsurance/drought-risk`,
  `GET /api/climatepulse/outlook`
- **Access:** `ngo`, `government`, `analyst`, `admin`
- **Status:** **Partial + manual.** NGO users can read county planning records
  and screening outputs, including the weather-adjusted outlook.
- **What it does not do:** It does not allocate aid, optimise humanitarian
  logistics, or measure the impact of past aid. County records are
  tenant-entered.

### 1.5 "Which communities generated verified carbon credits this year?"

- **Endpoints:** `GET /api/climatecarbon/credits`,
  `GET /api/climatecarbon/verification-summary`
- **Access:** `carbon_buyer`, `verifier`, `ngo`, `admin`, `farmer`
- **Status:** **Partial + manual.** A credit can only leave `verified_mrv`
  after an authorized verifier records a registry name and ID. Buyers see only
  `registered`, `issued` or `retired` credits.
- **Verified:** Typecheck passes; guard rails in
  `ClimateCarbonService.createCredit`, `registerCredit` and `getCredits`.
- **What it does not do:** ClimateOS does not query a registry API, perform an
  independent audit, or verify trees from satellite imagery.
  `metadata.registryCheck` is `manual_record_not_api_verified`, and the
  verification summary states `registryIntegration: "manual"`.

---

## 2. The five core outcomes

<a id="predict"></a>
### 2.1 Predict — **Partial**

| Capability | Status | Evidence |
| --- | --- | --- |
| Weather forecast with source/timestamp | **Live** | `WeatherService`, Open-Meteo adapter; synthetic fallback labelled `source: "synthetic"` |
| 16-day daily forecast | **Live** | `forecast_days=16`; source and generation time returned |
| 90-day empirical drought probability | **Available (unvalidated)** | `VisionService.seasonalOutlook`; Open-Meteo historical archive plus forecast anomaly; `validated: false` |
| Drought / flood / heat / crop-stress screening | **Verified in repository** | `ClimatePulseService.getOutlook`; rule-based, drivers and uncertainty returned |
| Weather-adjusted county food-security forecast | **Available (unvalidated)** | `VisionService.foodSecurityForecast`; requires a stored county assessment |
| Hazard *models* independently validated | **Unavailable** | No evaluation report exists; no accuracy figure is claimed |
| Satellite biomass / soil moisture | **Unavailable** | No Earth-observation feed connected |
| Disease outbreak surveillance | **Unavailable** | Not implemented |

No predictive accuracy percentage is claimed anywhere. The previous
"99.99% accuracy" claim is explicitly rejected in the capability register.
The 90-day figure is an empirical historical frequency, not a deterministic
forecast; skill beyond the 16-day forecast horizon is low.

<a id="protect"></a>
### 2.2 Protect — **Partial**

| Capability | Status | Evidence |
| --- | --- | --- |
| Location outlook with human-review trigger | **Verified in repository** | `review.humanReviewRequired` when the top score ≥ 60 |
| Alert records and acknowledgement field | **Verified in repository** | `alerts` model, `GET/POST /climatepulse/alerts` |
| SMS / email delivery | **Simulated** unless provider keys exist | Console outbox; `GET /api/integrations/status` |
| Official warning integration | **Unavailable** | No national met/hydrology feed |
| False-alarm / missed-event monitoring | **Unavailable** | No outcome tracking loop yet |

<a id="finance"></a>
### 2.3 Finance — **Partial**

| Capability | Status | Evidence |
| --- | --- | --- |
| Loan, policy and claim workflows | **Verified in repository** | `ClimateFinanceService`, guarded controllers |
| Wallet and transaction ledger | **Verified in repository** | `createTransaction` checks tenant wallet and balance |
| Indicative credit indicator | **Verified in repository, explicitly not a decision** | `getCreditScore`, `notLenderDecision: true` |
| Composite credit assessment | **Available (unvalidated)** | `VisionService.creditAssessment`: repayment 30%, historical yield 25%, water 15%, climate 15%, market 15%; missing factors are reported, not invented |
| Historical yield factor | **Available when harvest records exist** | New `YieldRecord` model; `POST /api/vision/yields`; otherwise `insufficient_data` |
| Weather-trigger claim assessment | **Available (unvalidated)** | `VisionService.claimAssessment`; observed window against climatology; recommendation for human review only |
| M-Pesa STK push | **Simulated** unless configured | `MpesaService`; no money moves in simulator |
| Satellite/assessor loss verification | **Unavailable** | No imagery or assessor integration |
| Licensed underwriting, fairness testing, settlement | **Unavailable** | Partner and regulator responsibility |

<a id="restore"></a>
### 2.4 Restore — **Partial**

| Capability | Status | Evidence |
| --- | --- | --- |
| Project, tree and measurement records | **Verified in repository** | `ClimateCarbonService` |
| Internal MRV verification by role | **Verified in repository** | `POST /climatecarbon/measurements/:id/verify`, verifier/admin only |
| Credit lifecycle: `verified_mrv → registered → retired` | **Verified in repository** | `createCredit`, `registerCredit`, `retireCredit` |
| Investor impact totals | **Available (record-derived)** | `GET /api/vision/impact`: farms, food, water, trees, carbon and credits; each metric states `measured: true/false` |
| Registry API verification | **Unavailable** | Registry IDs are recorded manually |
| Independent third-party audit | **Unavailable** | External process |
| Remote sensing of restoration | **Unavailable** | No imagery pipeline |

A measurement record is not a credit, and an internal verification is not a
registry issuance. The API states both in `verification-summary`. Impact
totals are record counts and sums, not a causal outcome study.

<a id="prosper"></a>
### 2.5 Prosper — **Partial**

| Capability | Status | Evidence |
| --- | --- | --- |
| Marketplace listings and buy orders | **Verified in repository** | `ClimateMarketService` |
| Asking-price ranges and buyer summaries | **Verified in repository** | `getPricing` declares `transactionPrices: false` |
| Asking-price trend / next-month direction | **Available (unvalidated)** | `VisionService.priceForecast`; requires three months of recorded asking prices; otherwise `insufficient_data` |
| Contract and logistics record workflows | **Verified in repository** | `getContracts`, logistics bookings |
| Verified transaction prices | **Unavailable** | No exchange or settlement feed |
| Measured farmer income outcomes | **Unavailable** | No outcome study; claim status `not_measured` |
| Guaranteed buyers or offtake | **Unavailable** | Not offered |

---

## 3. Stakeholder coverage

| Stakeholder | What they can actually do today | Status |
| --- | --- | --- |
| **Farmer** | Register/login, see own farm and advisories, get a crop water-balance ranking, request loans, use wallet records, list produce, record a harvest | Partial — real records, simulated settlement |
| **Government** | Read a county food-security outlook and a weather-adjusted forecast, manage county/national planning records | Partial — no official feed |
| **NGO** | Read county planning and targeting context; commission advisories | Partial — no allocation or impact measurement |
| **Bank / lender** | Read applications, county risk context, an indicative credit indicator and a composite assessment with historical yield/water/climate/market factors | Partial — not a lending decision |
| **Insurer** | Read policies and claims, run purpose-limited drought screening, evaluate a weather trigger for human review | Partial — not underwriting; no satellite verification |
| **Carbon buyer** | See only registered/issued/retired credits and marketplace listings | Partial — registry entry is manual |
| **Agribusiness** | Listings, orders, logistics, registered carbon credits | Partial |
| **Verifier** | Verify measurements, record registry details, retire credits | Partial — no registry API check |
| **Admin** | Tenant operations, audit logs, CSV exports | Verified in repository |

Access is enforced server-side by `@Roles()` guards and tenant scoping. Demo
accounts share one sandbox tenant run by one operator; that is a demonstration
choice, **not** a production data-sharing model. Production partners must be
separate tenants with explicit agreements and consent.

---

## 4. Success claims

| Claim in `clames.md` | Register status | Evidence / gap |
| --- | --- | --- |
| 5 million farmers using ClimateOS | **Future target** | No user count is claimed. Demo tenant only. |
| 20 countries integrated | **Future target** | Country field exists; one demo tenant in Kenya. |
| Governments running food-security planning | **Future target** | Workflow exists; no government deployment. |
| Banks using ClimateOS risk scores | **Future target** | Indicator exists; no bank uses it in production. |
| Insurers using weather intelligence | **Future target** | Screening and trigger assessment exist; no insurer integration. |
| Carbon markets buying through ClimateOS | **Future target** | Credit lifecycle exists; no registry or buyer settlement. |
| 99.99% predictive accuracy | **Rejected claim** | No universal accuracy figure is claimed or measurable. |
| 99.99% service availability | **Not verified** | No production SLO history. Monitoring probes are defined but not yet deployed. |
| "The real asset is the intelligence layer" | **Directional** | The schema, records and new computations exist; the claimed compounding intelligence advantage is not yet demonstrated. |

The honest position: ClimateOS is a working, tested, multi-tenant decision-
support platform with real weather data, a real historical archive, real record
workflows and transparent unvalidated computations. It is not yet a validated
predictive system, a licensed financial provider, a carbon registry, or a
continental deployment.

---

## 5. Integration modes

| Integration | Mode | Provider / fallback |
| --- | --- | --- |
| Weather forecast | **Live** | Open-Meteo; synthetic fallback labelled in response |
| Weather history / climatology | **Live** | Open-Meteo archive; unavailable is reported, never synthesised |
| Seasonal outlook | **Available (unvalidated)** | Empirical archive frequency plus forecast anomaly |
| SMS | **Simulated** or live | Africa's Talking when configured; console outbox otherwise |
| Email | **Simulated** or live | Resend when configured; console otherwise |
| Payments | **Simulated** or live | M-Pesa Daraja when configured; simulator otherwise |
| AI guidance | **Rules** or external | Rule engine, or OpenAI-compatible endpoint when keyed |
| Satellite / IoT / drone | **Unavailable** | No feed |
| Carbon registry | **Manual** | Verifier-entered registry ID |
| Government data | **Manual** | Tenant-entered county/national records |
| Market prices | **Manual** | Seller asking prices from listings; trend is unvalidated |
| Identity verification | **Unavailable** | No national ID or business registry check |

---

## 6. What changed on 9 December 2026

This build closed every vision function that can be computed from data already
available to the repository:

1. **90-day seasonal outlook** — `GET /api/vision/seasonal-outlook` uses the
   Open-Meteo historical archive (5 years) and the live 16-day forecast to
   produce an empirical drought probability and rainfall distribution.
2. **Crop-switch recommendation** — `GET /api/vision/crop-recommendation`
   ranks ten crops by water balance and heat stress and can return an explicit
   "plant X instead of Y" instruction.
3. **Asking-price direction** — `GET /api/vision/price-forecast` fits a linear
   trend to monthly median asking prices and states the expected direction.
4. **Composite credit assessment** — `GET /api/vision/credit-assessment` adds
   historical yield, water risk, climate risk and market risk to the existing
   repayment indicator.
5. **Weather-trigger claim assessment** — `GET /api/vision/claims/:id/assessment`
   checks a rainfall-deficit, excess-rainfall or heat trigger against the
   observed window and climatology.
6. **Investor impact totals** — `GET /api/vision/impact` computes farms, food,
   water, trees, carbon and credits from records, with `measured` flags.
7. **Weather-adjusted food-security forecast** —
   `GET /api/vision/food-security-forecast` blends stored county assessments
   with the seasonal drought signal.
8. **Harvest records** — new `YieldRecord` model and
   `GET/POST /api/vision/yields`; historical yield is never invented.

None of these is claimed as validated. Each response carries
`validated: false`, its method, its sample, and its limitations.

---

## 7. How this register is verified

| Check | Command | Last result |
| --- | --- | --- |
| Backend types | `npx tsc -p backend/tsconfig.json --noEmit` | Pass |
| Web types | `npx tsc -p apps/web/tsconfig.json --noEmit` | Pass |
| Backend unit tests | `npm test --workspace=backend` | Pass |
| Documentation compliance | `node tests/docs-compliance.test.cjs` | Pass |
| Web build | `npm run build --workspace=apps/web` | Pass |
| AI engine | `python ai-engine/run_tests.py` | Pass |
| Capability register | `curl /api/system/capabilities` | Returns modes, outcomes, claims |
| Vision alignment | `curl /api/vision/alignment` | Returns claim-by-claim status |
| Seasonal outlook | `curl "/api/vision/seasonal-outlook?county=Nakuru&horizonDays=90"` | Live archive; `validated: false` |
| Crop recommendation | `curl "/api/vision/crop-recommendation?county=Turkana&crop=Maize"` | Returns a ranked switch |
| Price direction | `curl "/api/vision/price-forecast?commodity=Maize"` | Forecast or `insufficient_data` |
| Claim trigger | `curl /api/vision/claims/:id/assessment` | Returns `triggerMet` and human-review recommendation |

The build and test results above must be re-run and updated after any change
to the claims, guards or integrations.

---

## 8. External evidence still required

None of the following can be produced by this repository alone:

1. Independent validation of any hazard, agronomic or credit model.
2. Official government, met-service or registry data agreements.
3. Licensed lending, insurance or carbon-market participation.
4. Real provider credentials and sender/payment approvals.
5. Satellite/Earth-observation credentials and a validated imagery pipeline.
6. Legal review of privacy, terms, DPAs and financial disclosures.
7. Penetration test and remediation.
8. Screen-reader and accessibility audit on a release candidate.
9. Production SLO history for any availability claim.
10. A farmer income outcome study for the "prosper" claim.
11. Consent and data-sharing agreements for multi-tenant partner deployments.
12. Operational scale evidence for five million farmers and twenty countries.

Until these are closed, the correct description of the platform is the one in
section 4: a working decision-support platform with clearly labelled partial,
simulated, manual, unvalidated and unavailable capabilities.
