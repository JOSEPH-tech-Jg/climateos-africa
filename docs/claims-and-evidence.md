# ClimateOS Africa — Claims and Evidence Register

**Status:** living register. **Last verified:** 7 December 2026.
**Governing documents:** [`clames.md`](../clames.md) (mission) and
[`CLIMATEOS_VISION_ACCEPTANCE.md`](../CLIMATEOS_VISION_ACCEPTANCE.md)
(acceptance gates).

The acceptance rule is simple: a requirement is complete only when its
acceptance evidence is produced and reviewed. A screen, a database table or a
seed record is not evidence. This register states, for each mission claim,
what exists, how it was verified, and what is still missing.

## Status vocabulary

| Status | Meaning |
| --- | --- |
| **Live** | Calls a real external provider; response carries source and timestamp. |
| **Verified in repository** | Implemented and checked by a build, test, typecheck or live API call in this environment. |
| **Partial** | A real workflow exists, but a material part of the claim (model validation, settlement, independent audit) does not. |
| **Simulated** | Implemented behind a simulator with no external effect. Clearly labelled in the UI and API. |
| **Manual** | Depends on a person entering or approving data; not an official or automated feed. |
| **Unavailable** | Not connected. The product says so instead of substituting a plausible value. |
| **Future target** | A goal, not a current capability or count. |

## Machine-readable source of truth

`GET /api/system/capabilities` returns the same integration modes, outcomes,
stakeholder access, claims and honesty rule that this document describes. The
web page `/status` renders that response. If this document and the endpoint
disagree, the endpoint is what a running deployment actually claims — fix the
document.

Verification:

```bash
curl -s http://localhost:4000/api/system/capabilities
```

---

## 1. The five questions from the mission

### 1.1 "Which counties are likely to face food shortages in the next six months?"

- **Endpoint:** `GET /api/climategov/food-security/outlook?horizonDays=180`
- **Access:** `government`, `admin`, `analyst`, `ngo`
- **Status:** **Partial + manual.** Ranks counties using county food-security
  and climate scores stored in the tenant, with recent alert counts as context.
- **Verified:** Typecheck passes; route is guarded; the seed provides eight
  demonstration county records.
- **What it does not do:** It is not a validated food-security forecasting
  model. If no county assessment is stored, the endpoint returns
  `status: "insufficient_data"` and an explicit answer saying it cannot rank
  counties. It never invents a ranking.
- **Blocking evidence:** Independent model validation, an official data feed
  and authority sign-off before any result is published as a shortage
  classification.

### 1.2 "Which farmers have the lowest drought risk?"

- **Endpoint:** `GET /api/climateinsurance/drought-risk?limit=25`
- **Access:** `insurer`, `lender`, `admin` (other finance roles get the same
  screening with farmer names masked)
- **Status:** **Partial + manual.** A county-level proxy: tenant-entered county
  climate score plus a capped penalty for recent county alerts.
- **Verified:** Typecheck passes; the response declares
  `purpose: "decision_support_only_not_underwriting"`, `validated: false`, and
  a `model.limitations` list.
- **What it does not do:** No farm-level soil, irrigation, crop-stage or
  satellite biomass data. Not calibrated, not insurer-approved, and not a
  basis for declining cover or setting a premium without human review.

### 1.3 "What crop should I plant next season?"

- **Endpoint:** `GET /api/climateshield/crop-advice?county=Nakuru&crop=Maize`
- **Access:** every signed-in role (farmer-facing by design)
- **Status:** **Partial + rules / optional external LLM.** Returns options,
  trade-offs, assumptions, uncertainty and a `farmerDecides: true` boundary.
- **Verified:** Typecheck passes; the AI adapter returns `source: "rules"` when
  no key is configured and `source: "openai"` when `OPENAI_API_KEY` is set.
- **What it does not do:** It is not an agronomist-validated recommendation. No
  soil test, seed catalogue or input price is connected. The answer says so.

### 1.4 "Where should we focus aid before a crisis develops?"

- **Endpoints:** `GET /api/climategov/food-security/outlook`,
  `GET /api/climateinsurance/drought-risk`, `GET /api/climatepulse/outlook`
- **Access:** `ngo`, `government`, `analyst`, `admin`
- **Status:** **Partial + manual.** NGO users can read county planning records
  and screening outputs. No targeting optimisation or humanitarian logistics
  model exists.
- **What it does not do:** It does not allocate aid, and it does not claim to
  measure the impact of past aid. County records are tenant-entered.

### 1.5 "Which communities generated verified carbon credits this year?"

- **Endpoints:** `GET /api/climatecarbon/credits`,
  `GET /api/climatecarbon/verification-summary`
- **Access:** `carbon_buyer`, `verifier`, `ngo`, `admin`, `farmer`
- **Status:** **Partial + manual.** A credit can only leave `verified_mrv`
  after an authorized verifier records a registry name and ID. Buyers see only
  `registered`, `issued` or `retired` credits.
- **Verified:** Typecheck passes; guard rails in
  `ClimateCarbonService.createCredit`, `registerCredit` and `getCredits`.
- **What it does not do:** ClimateOS does not query a registry API and does not
  perform an independent audit. `metadata.registryCheck` is
  `manual_record_not_api_verified`, and the verification summary states
  `registryIntegration: "manual"`.

---

## 2. The five core outcomes

<a id="predict"></a>
### 2.1 Predict — **Partial**

| Capability | Status | Evidence |
| --- | --- | --- |
| Weather forecast with source/timestamp | **Live** | `WeatherService`, Open-Meteo adapter; synthetic fallback labelled `source: "synthetic"` |
| Drought / flood / heat / crop-stress screening | **Verified in repository** | `ClimatePulseService.getOutlook`; rule-based, drivers and uncertainty returned |
| Hazard *models* independently validated | **Unavailable** | No evaluation report exists; no accuracy figure is claimed |
| Satellite biomass / soil moisture | **Unavailable** | No Earth-observation feed connected |
| Disease outbreak surveillance | **Unavailable** | Not implemented |

No predictive accuracy percentage is claimed anywhere. The previous
"99.99% accuracy" claim is explicitly rejected in the capability register.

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
| M-Pesa STK push | **Simulated** unless configured | `MpesaService`; no money moves in simulator |
| Licensed underwriting, fairness testing, settlement | **Unavailable** | Partner and regulator responsibility |

<a id="restore"></a>
### 2.4 Restore — **Partial**

| Capability | Status | Evidence |
| --- | --- | --- |
| Project, tree and measurement records | **Verified in repository** | `ClimateCarbonService` |
| Internal MRV verification by role | **Verified in repository** | `POST /climatecarbon/measurements/:id/verify`, verifier/admin only |
| Credit lifecycle: `verified_mrv → registered → retired` | **Verified in repository** | `createCredit`, `registerCredit`, `retireCredit` |
| Registry API verification | **Unavailable** | Registry IDs are recorded manually |
| Independent third-party audit | **Unavailable** | External process |
| Remote sensing of restoration | **Unavailable** | No imagery pipeline |

A measurement record is not a credit, and an internal verification is not a
registry issuance. The API states both in `verification-summary`.

<a id="prosper"></a>
### 2.5 Prosper — **Partial**

| Capability | Status | Evidence |
| --- | --- | --- |
| Marketplace listings and buy orders | **Verified in repository** | `ClimateMarketService` |
| Asking-price ranges and buyer summaries | **Verified in repository** | `getPricing` declares `transactionPrices: false` |
| Contract and logistics record workflows | **Verified in repository** | `getContracts`, logistics bookings |
| Verified transaction prices | **Unavailable** | No exchange or settlement feed |
| Measured farmer income outcomes | **Unavailable** | No outcome study; claim status `not_measured` |
| Guaranteed buyers or offtake | **Unavailable** | Not offered |

---

## 3. Stakeholder coverage

| Stakeholder | What they can actually do today | Status |
| --- | --- | --- |
| **Farmer** | Register/login, see own farm and advisories, request loans, use wallet records, list produce, view crop advice | Partial — real records, simulated settlement |
| **Government** | Read a county food-security outlook from tenant records, manage county/national planning records | Partial — no official feed |
| **NGO** | Read county planning and targeting context; commission advisories | Partial — no allocation or impact measurement |
| **Bank / lender** | Read applications, county risk context and an indicative credit indicator | Partial — not a lending decision |
| **Insurer** | Read policies and claims, run purpose-limited drought screening | Partial — not underwriting |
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
| Insurers using weather intelligence | **Future target** | Screening exists; no insurer integration. |
| Carbon markets buying through ClimateOS | **Future target** | Credit lifecycle exists; no registry or buyer settlement. |
| 99.99% predictive accuracy | **Rejected claim** | No universal accuracy figure is claimed or measurable. |
| 99.99% service availability | **Not verified** | No production SLO history. Monitoring probes are defined but not yet deployed. |
| "The real asset is the intelligence layer" | **Directional** | The schema and records exist; the claimed compounding intelligence advantage is not yet demonstrated. |

The honest position: ClimateOS is a working, tested, multi-tenant decision-
support platform with real weather data and real record workflows. It is not
yet a validated predictive system, a licensed financial provider, a carbon
registry, or a continental deployment.

---

## 5. Integration modes

| Integration | Mode | Provider / fallback |
| --- | --- | --- |
| Weather | **Live** | Open-Meteo; synthetic fallback labelled in response |
| SMS | **Simulated** or live | Africa's Talking when configured; console outbox otherwise |
| Email | **Simulated** or live | Resend when configured; console otherwise |
| Payments | **Simulated** or live | M-Pesa Daraja when configured; simulator otherwise |
| AI guidance | **Rules** or external | Rule engine, or OpenAI-compatible endpoint when keyed |
| Satellite / IoT / drone | **Unavailable** | No feed |
| Carbon registry | **Manual** | Verifier-entered registry ID |
| Government data | **Manual** | Tenant-entered county/national records |
| Market prices | **Manual** | Seller asking prices from listings |
| Identity verification | **Unavailable** | No national ID or business registry check |

---

## 6. How this register is verified

| Check | Command | Last result |
| --- | --- | --- |
| Backend types | `npx tsc -p backend/tsconfig.json --noEmit` | Pass |
| Web types | `npx tsc -p apps/web/tsconfig.json --noEmit` | Pass |
| Backend unit tests | `npm test --workspace=backend` | Pass |
| Documentation compliance | `node tests/docs-compliance.test.cjs` | Pass |
| Web build | `npm run build --workspace=apps/web` | Pass |
| AI engine | `python ai-engine/run_tests.py` | Pass |
| Capability register | `curl /api/system/capabilities` | Returns modes, outcomes, claims |
| Carbon guard rails | `npm test --workspace=backend -- carbon` | Covered by unit tests |
| Market pricing basis | `npm test --workspace=backend -- market` | Covered by unit tests |

The build and test results above must be re-run and updated after any change
to the claims, guards or integrations.

---

## 7. External evidence still required

None of the following can be produced by this repository alone:

1. Independent validation of any hazard, agronomic or credit model.
2. Official government, met-service or registry data agreements.
3. Licensed lending, insurance or carbon-market participation.
4. Real provider credentials and sender/payment approvals.
5. Legal review of privacy, terms, DPAs and financial disclosures.
6. Penetration test and remediation.
7. Screen-reader and accessibility audit on a release candidate.
8. Production SLO history for any availability claim.
9. A farmer income outcome study for the "prosper" claim.
10. Consent and data-sharing agreements for multi-tenant partner deployments.

Until these are closed, the correct description of the platform is the one in
section 4: a working decision-support platform with clearly labelled partial,
simulated, manual and unavailable capabilities.
