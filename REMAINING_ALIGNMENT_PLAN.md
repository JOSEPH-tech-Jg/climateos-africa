# ClimateOS Africa — Remaining Alignment Plan (Mock-Data Edition)

**Status:** implementation plan, not evidence.
**Date:** 9 December 2026.
**Companion documents:** [`docs/vision-alignment.md`](docs/vision-alignment.md),
[`docs/claims-and-evidence.md`](docs/claims-and-evidence.md),
[`CLIMATEOS_VISION_ACCEPTANCE.md`](CLIMATEOS_VISION_ACCEPTANCE.md).
**Machine-readable status:** `GET /api/vision/alignment`.

> **The honesty rule for this document.**
> Mock data can make every code path *runnable and demonstrable*. It cannot
> make a model *validated*, a registry *queried*, a satellite *real*, an
> insurer *licensed*, or a user base *large*. Anything closed with mock data
> stays labelled `unvalidated` and `provenance: "mock"`. Nothing in this plan
> may be used to change a claim to `verified: true`.

This plan answers one question: **what would it take to move each remaining
vision row from partial/external to functionally complete, using mock example
data where real data is not yet available — and which rows still cannot be
closed even then?**

---

## 0. Where the remaining gap actually is

`GET /api/vision/alignment` currently returns 16 rows. Nine are already
implemented as real, unvalidated computations. The remaining work falls into
three buckets, and only the first two can be progressed with mock data:

| Bucket | Rows | Can mock data close the code path? | Can mock data make it "verified"? |
| --- | --- | --- | --- |
| **A. Functional gaps** — a real feature is missing but can be built against mock records | NGO aid targeting; corporation production forecast; satellite adapter; registry adapter; government feed importer | Yes | No |
| **B. Evidence gaps** — the computation exists but has no evaluation | Seasonal outlook; crop recommendation; price direction; credit assessment; claim assessment; impact | Partly (a harness can compute metrics) | **No** — needs independent review |
| **C. Non-code gaps** — legal, licensed, or real-world | Licensed underwriting/settlement; official data agreements; independent audit; 5M farmers / 20 countries; 99.99% accuracy | **No** | **No** |

Use this vocabulary in every response and PR:

```text
dataOrigin: "mock" | "live" | "manual" | "unavailable"
validationStatus: "unvalidated" | "in_review" | "validated"
```

Do not collapse these. A function can be `dataOrigin: "mock"` and
`validationStatus: "unvalidated"` while being fully demonstrable.

### Definition of done for this plan

| Milestone | Meaning | What it unlocks |
| --- | --- | --- |
| **Mock-complete** | Every remaining functional row has a working endpoint, seed data and UI, all labelled. | A full end-to-end demo of the vision narrative. |
| **Evidence-ready** | A backtest/fairness harness produces metrics and a review packet. | A domain expert can start review. |
| **Verified** | A named reviewer signs a method, sample and result. | The only state that permits `verified: true`. |

This plan gets the repo to **mock-complete** and **evidence-ready**. It cannot
get it to **verified**.

---

## 1. Ground rules before you add mock data

1. **Every mock record carries `metadata.demo: true` and
   `metadata.provenance: "mock"`.** The demo tenant already uses this pattern.
2. **Never edit `validated: true` by hand.** `VisionService` returns it; a
   reviewer flips a separate `validationStatus` after review.
3. **Keep mock data in the demo tenant (`org_demo_ke`).** Never mix it with a
   partner tenant.
4. **Add a `dataOrigin` field to every vision response.** Mock-backed responses
   must say so. Suggested patch in `backend/src/modules/vision/vision.service.ts`:

   ```ts
   // at the top of each method, after loading records
   const dataOrigin = records.some(
     (r) => (r.metadata as any)?.provenance === "mock",
   )
     ? "mock"
     : "live";
   // ... then include `dataOrigin` in the returned object
   ```

5. **Add a mock badge to the UI.** In
   `apps/web/src/components/DataModeNotice.tsx`, add a tone:

   ```ts
   mock: "border-violet-400/40 bg-violet-400/10 text-violet-100",
   ```

6. **Feature-flag every mock adapter** (see §5). Default is off/unavailable.
   ```bash
   VISION_MOCK_SATELLITE=false
   VISION_MOCK_REGISTRY=false
   VISION_MOCK_GOV_FEED=false
   VISION_MOCK_SCALE=false
   ```

---

## 2. Environment and login

Start PostgreSQL, the API and the web app as usual, then get an admin token.

```bash
BASE=http://localhost:4000/api

# Admin can create every record used in this plan.
TOKEN=$(curl -s -X POST "$BASE/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"identifier":"admin@climateos.africa","password":"AdminDemo2026!"}' \
  | jq -r .accessToken)

AUTH="Authorization: Bearer $TOKEN"
JSON="Content-Type: application/json"
```

Demo IDs used below:

```text
tenant:  org_demo_ke
farmer:  farmer_demo_wanjiku   (Wanjiku Kamau, Nakuru, 4.2 ha, Maize)
```

Do not hard-code other IDs (claims, projects, credits). Fetch them with
`jq -r .id` as shown; CUIds differ per environment.

---

## 3. Phase A — Mock data pack (make the demo complete)

Run these in order. Every block is safe to re-run if you first check whether
the record already exists; where a duplicate would distort a metric, the check
is shown.

### A.1 Harvest history — historical yield and “food produced”

`GET /api/vision/credit-assessment` only reports historical yield when
`YieldRecord` rows exist. Add three seasons that show a trend and one different
crop.

```bash
# Check first
curl -s "$BASE/vision/yields?farmerId=farmer_demo_wanjiku" -H "$AUTH" | jq length

for payload in \
  '{"farmerId":"farmer_demo_wanjiku","crop":"Maize","season":"2023 long rains","areaHa":1.5,"yieldKg":3900,"harvestedAt":"2023-08-15T12:00:00.000Z","metadata":{"demo":true,"provenance":"mock","note":"Mock harvest for demo"}}' \
  '{"farmerId":"farmer_demo_wanjiku","crop":"Maize","season":"2024 long rains","areaHa":1.8,"yieldKg":4700,"harvestedAt":"2024-08-20T12:00:00.000Z","metadata":{"demo":true,"provenance":"mock"}}' \
  '{"farmerId":"farmer_demo_wanjiku","crop":"Maize","season":"2025 long rains","areaHa":2.0,"yieldKg":5900,"harvestedAt":"2025-08-18T12:00:00.000Z","metadata":{"demo":true,"provenance":"mock"}}' \
  '{"farmerId":"farmer_demo_wanjiku","crop":"Beans","season":"2025 short rains","areaHa":0.6,"yieldKg":540,"harvestedAt":"2025-12-20T12:00:00.000Z","metadata":{"demo":true,"provenance":"mock"}}'
do
  curl -s -X POST "$BASE/vision/yields" -H "$AUTH" -H "$JSON" -d "$payload" > /dev/null
done

curl -s "$BASE/vision/credit-assessment" -H "$AUTH" \
  | jq '{score, band, historicalYield, dataOrigin}'
curl -s "$BASE/vision/impact" -H "$AUTH" | jq '.metrics.foodProducedKg'
```

**Acceptance:** `historicalYield.measured: true`, a non-null
`averageYieldKgHa`, and `foodProducedKg.measured: true`.
**Mock boundary:** this is record arithmetic; it does not prove yield
prediction skill.

### A.2 Asking-price history — next-month direction

The API blocks back-dating `createdAt` (immutable field), so history is supplied
inside a single listing’s `metadata.priceHistory`. `VisionService.priceForecast`
already reads that array.

```bash
curl -s -X POST "$BASE/climatemarket/listings" -H "$AUTH" -H "$JSON" -d '{
  "farmerId": "farmer_demo_wanjiku",
  "commodity": "Maize",
  "quantityKg": 500,
  "pricePerKg": 82,
  "currency": "KES",
  "county": "Nakuru",
  "status": "open",
  "metadata": {
    "demo": true,
    "provenance": "mock",
    "note": "Mock asking-price history; not transaction prices",
    "priceHistory": [
      { "date": "2026-06-15", "pricePerKg": 62 },
      { "date": "2026-07-15", "pricePerKg": 65 },
      { "date": "2026-08-15", "pricePerKg": 69 },
      { "date": "2026-09-15", "pricePerKg": 72 },
      { "date": "2026-10-15", "pricePerKg": 76 },
      { "date": "2026-11-15", "pricePerKg": 79 }
    ]
  }
}' | jq '{id, commodity, pricePerKg}'

curl -s "$BASE/vision/price-forecast?commodity=Maize" -H "$AUTH" \
  | jq '{status, direction, expectedChangePct, confidence, dataOrigin}'
```

**Acceptance:** `status: "forecast"` and a direction. If it says
`insufficient_data`, confirm all six months parsed and prices are > 0.
**Mock boundary:** still asking prices, never transaction prices.

### A.3 County food-security and climate scores — shortages forecast

`foodSecurityForecast` needs stored county assessments. Use the three counties
already present in `COUNTY_COORDS` so the seasonal outlook fetches real archive
data.

```bash
for row in \
  '{"county":"Turkana","score":88,"metadata":{"demo":true,"provenance":"mock","drivers":["below-normal long rains","pasture loss","market price spike"]}}' \
  '{"county":"Machakos","score":58,"metadata":{"demo":true,"provenance":"mock","drivers":["delayed onset","low soil moisture"]}}' \
  '{"county":"Nakuru","score":32,"metadata":{"demo":true,"provenance":"mock","drivers":["near-normal rainfall","stable prices"]}}'
do
  curl -s -X POST "$BASE/climategov/county/food-security" -H "$AUTH" -H "$JSON" -d "$row" > /dev/null
done

for row in \
  '{"county":"Turkana","score":35,"metadata":{"demo":true,"provenance":"mock"}}' \
  '{"county":"Machakos","score":48,"metadata":{"demo":true,"provenance":"mock"}}' \
  '{"county":"Nakuru","score":62,"metadata":{"demo":true,"provenance":"mock"}}'
do
  curl -s -X POST "$BASE/climategov/county/climate-score" -H "$AUTH" -H "$JSON" -d "$row" > /dev/null
done

curl -s "$BASE/vision/food-security-forecast?horizonDays=180" -H "$AUTH" \
  | jq '{status, answer, weatherUsed, counties: [.counties[] | {county, weatherAdjustedRisk, riskBand}], dataOrigin}'
```

**Acceptance:** `status: "assessed"`, `weatherUsed: true`, and Turkana ranked
high. Because the drought term is 40% of the blend, a score of 88 yields a high
band when the seasonal probability is ≥ 45%. If Turkana is not high, raise the
mock score or lower the horizon; do not change the weighting to force a result.
**Mock boundary:** the assessments are tenant-entered mock values, not an
official shortage classification.

### A.4 Insurance claims with explicit triggers — weather-trigger assessment

`claimAssessment` merges `policy.metadata` and `claim.metadata`, then reads
`trigger`, `windowDays`, `thresholdPct`, `thresholdC`, `minRainfallMm`. The
weather is real; the threshold is the mock lever.

```bash
# Rainfall-deficit demo. thresholdPct=150 almost always meets the deficit
# trigger because observed/expected will be <= 150%.
DEFICIT=$(curl -s -X POST "$BASE/climateinsurance/claims" -H "$AUTH" -H "$JSON" -d '{
  "farmerId": "farmer_demo_wanjiku",
  "amount": 120000,
  "currency": "KES",
  "status": "submitted",
  "reason": "Mock rainfall-deficit claim for demo",
  "metadata": {
    "demo": true,
    "provenance": "mock",
    "trigger": "rainfall_deficit",
    "windowDays": 30,
    "thresholdPct": 150
  }
}' | jq -r .id)

curl -s "$BASE/vision/claims/$DEFICIT/assessment" -H "$AUTH" \
  | jq '{status, trigger, observedRainfallMm, expectedRainfallMm, ratioPct, thresholdPct, triggerMet, recommendation, settlement, satelliteVerification, dataOrigin}'

# Heat-stress demo. thresholdC=20 forces a met heat trigger.
HEAT=$(curl -s -X POST "$BASE/climateinsurance/claims" -H "$AUTH" -H "$JSON" -d '{
  "farmerId": "farmer_demo_wanjiku",
  "amount": 45000,
  "currency": "KES",
  "status": "submitted",
  "reason": "Mock heat-stress claim for demo",
  "metadata": {
    "demo": true,
    "provenance": "mock",
    "trigger": "heat_stress",
    "windowDays": 30,
    "thresholdC": 20
  }
}' | jq -r .id)

curl -s "$BASE/vision/claims/$HEAT/assessment" -H "$AUTH" \
  | jq '{trigger, observedMaxTempC, thresholdC, triggerMet, recommendation, satelliteVerification}'
```

To demonstrate a **decline**, set `thresholdPct: 40` for the deficit claim (a
ratio of ~100% will not meet 40%). To demonstrate a heat decline, set
`thresholdC: 50`.
**Acceptance:** both `triggerMet` states are reachable, and every response still
says `settlement: "simulated"` and `satelliteVerification: "unavailable"`.
**Mock boundary:** mock thresholds demonstrate the workflow; they are not a
policy contract.

### A.5 Carbon lifecycle — project → MRV → mocked registry → retire

This exercises the existing manual registry path end to end.

```bash
PROJECT=$(curl -s -X POST "$BASE/climatecarbon/projects" -H "$AUTH" -H "$JSON" -d '{
  "name": "Mock Nakuru Agroforestry Project",
  "county": "Nakuru",
  "country": "KE",
  "methodology": "AR-AMS0007",
  "status": "design",
  "areaHa": 120,
  "metadata": { "demo": true, "provenance": "mock" }
}' | jq -r .id)

MEASUREMENT=$(curl -s -X POST "$BASE/climatecarbon/measurements" -H "$AUTH" -H "$JSON" -d "{
  \"projectId\": \"$PROJECT\",
  \"metric\": \"soil_carbon\",
  \"value\": 42.5,
  \"unit\": \"tCO2e\",
  \"measuredAt\": \"2026-11-30T12:00:00.000Z\",
  \"metadata\": { \"demo\": true, \"provenance\": \"mock\", \"method\": \"fixed-depth soil sampling\" }
}" | jq -r .id)

# Verification requires verifier or admin.
curl -s -X POST "$BASE/climatecarbon/measurements/$MEASUREMENT/verify" -H "$AUTH" -H "$JSON" \
  -d '{"note":"Mock verification record for demo","organization":"Mock Verifier Ltd"}' \
  | jq '{id, verified, metadata}'

CREDIT=$(curl -s -X POST "$BASE/climatecarbon/credits" -H "$AUTH" -H "$JSON" \
  -d "{\"projectId\":\"$PROJECT\",\"vintage\":2026,\"priceUsd\":18.5}" \
  | jq -r .id)

# Manual registry entry. This is the mock "registry", not an API check.
curl -s -X POST "$BASE/climatecarbon/credits/$CREDIT/register" -H "$AUTH" -H "$JSON" \
  -d '{"registryName":"Mock Registry (Plan Vivo-style)","registryId":"MOCK-KE-2026-0001"}' \
  | jq '{status, metadata}'

curl -s -X POST "$BASE/climatecarbon/credits/$CREDIT/retire" -H "$AUTH" | jq '{status}'

curl -s "$BASE/climatecarbon/verification-summary" -H "$AUTH" \
  | jq '{registryIntegration, totals}'
curl -s "$BASE/vision/impact" -H "$AUTH" | jq '.metrics | {treesPlanted, carbonStoredTco2e, creditsIssuedTco2e}'
```

**Acceptance:** the credit passes `verified_mrv → registered → retired`, and
`verification-summary.registryIntegration` still says `"manual"`.
**Mock boundary:** a registry ID typed by a human is not registry verification.

### A.6 NGO aid targeting — close the functional gap

The data models exist but there is no ranking/optimisation endpoint. Add one.

**Step 1 — seed targeting context (mock):**

```bash
curl -s -X POST "$BASE/climategov/humanitarian-targets" -H "$AUTH" -H "$JSON" -d '{
  "county":"Turkana","peopleTargeted":180000,"status":"active",
  "metadata":{"demo":true,"provenance":"mock","needs":["water trucking","feed"]}
}' | jq '{id}'

curl -s -X POST "$BASE/climategov/resource-allocations" -H "$AUTH" -H "$JSON" -d '{
  "resource":"water trucking (litres)","quantity":250000,"county":"Turkana","status":"proposed",
  "metadata":{"demo":true,"provenance":"mock","budgetKes":9000000}
}' | jq '{id}'
```

**Step 2 — add `GET /api/vision/aid-targeting`** in
`backend/src/modules/vision/vision.service.ts`. Transparent scoring, no black
box:

```ts
async aidTargeting(tenantId: string, budgetKes = 10_000_000) {
  const forecast = await this.foodSecurityForecast(tenantId, 180);
  if (forecast.status !== "assessed") return forecast;

  const targets = await this.prisma.humanitarianTarget.findMany({ where: { tenantId } });
  const allocationByCounty = new Map(
    targets.map((t) => [t.county, t.peopleTargeted ?? 0]),
  );

  // Priority = weather-adjusted risk × people targeted. Normalise to the
  // highest-need county, then split the stated budget proportionally.
  const scored = forecast.counties.map((row) => ({
    ...row,
    peopleTargeted: allocationByCounty.get(row.county) ?? 0,
    priorityScore: row.weatherAdjustedRisk * Math.log10(10 + (allocationByCounty.get(row.county) ?? 0)),
  }));
  const total = scored.reduce((s, r) => s + r.priorityScore, 0) || 1;
  const plan = scored
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .map((r) => ({ ...r, budgetKes: Math.round((r.priorityScore / total) * budgetKes) }));

  return {
    status: "assessed",
    basis: "weather_adjusted_food_security_plus_targeted_population",
    budgetKes,
    plan,
    dataOrigin: "mock" as const,
    validated: false,
    caveats: [
      "Allocation arithmetic on tenant-entered targets, not a humanitarian needs assessment.",
      "No logistics, procurement, delivery or outcome tracking is included.",
      "Aid agencies must apply their own protection, targeting and Do-No-Harm review.",
    ],
  };
}
```

Wire it in `vision.controller.ts` under `@Roles(...GOVERNMENT_ROLES)`.

**Acceptance:** `/vision/aid-targeting` ranks counties and splits a stated
budget. **Mock boundary:** this is allocation arithmetic, not an aid decision.

### A.7 Corporation production forecast — close the functional gap

Add a production record and a forecast endpoint. Do not reuse
`YieldRecord` as if it were planted-area data.

**Step 1 — Prisma model** (`backend/prisma/schema.prisma`):

```prisma
model CropProductionRecord {
  id         String   @id @default(cuid())
  tenantId   String
  county     String
  crop       String   @default("Maize")
  season     String
  plantedHa  Float    @default(0)
  harvestedKg Float   @default(0)
  producedAt DateTime @default(now())
  metadata   Json?
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  @@index([tenantId, crop, county])
  @@index([tenantId, producedAt])
}
```

Create the migration with `npx prisma migrate dev --name crop_production_record`
and add the same RLS block used by `YieldRecord`.

**Step 2 — seed mock production (via a seed script, not the API, so it can set
historical dates):**

```ts
// backend/prisma/seed-production-mock.ts
const rows = [
  { county: "Nakuru", crop: "Maize", season: "2023 LR", plantedHa: 1200, harvestedKg: 3_000_000 },
  { county: "Nakuru", crop: "Maize", season: "2024 LR", plantedHa: 1150, harvestedKg: 3_220_000 },
  { county: "Nakuru", crop: "Maize", season: "2025 LR", plantedHa: 1100, harvestedKg: 2_970_000 },
  { county: "Machakos", crop: "Maize", season: "2023 LR", plantedHa: 800, harvestedKg: 1_600_000 },
  { county: "Machakos", crop: "Maize", season: "2024 LR", plantedHa: 820, harvestedKg: 1_480_000 },
  { county: "Machakos", crop: "Maize", season: "2025 LR", plantedHa: 790, harvestedKg: 1_390_000 },
];
// insert with metadata: { demo: true, provenance: "mock" }
```

**Step 3 — add `GET /api/vision/production-forecast?crop=Maize&horizonDays=180`.**
Method: trend on yield per hectare × current planted area × a bounded seasonal
drought adjustment.

```ts
const yieldPerHa = rows.map((r) => r.harvestedKg / r.plantedHa);
const trend = linearRegression(yieldPerHa.map((y, i) => ({ x: i, y })));
const expectedYieldPerHa = Math.max(0, trend.intercept + trend.slope * yieldPerHa.length);
const latestPlantedHa = rows.at(-1)!.plantedHa;
const seasonal = await this.seasonalOutlook(tenantId, county, 180);
const drought = seasonal.status === "assessed" ? (seasonal.droughtProbabilityPct ?? 0) : null;
const adjustment = drought === null ? 1 : Math.max(0.6, 1 - drought / 200); // capped, not a model
const forecastKg = Math.round(expectedYieldPerHa * latestPlantedHa * adjustment);
```

Return `method`, `samples`, `forecastKg`, `confidence`, `dataOrigin: "mock"`,
`validated: false`, and caveats (“no field-level agronomy, no satellite, no
market demand”). **Mock boundary:** a trend on mock county totals is a demo,
not a production forecast.

### A.8 Prove the pack

```bash
curl -s "$BASE/vision/alignment" | jq '{overall, closed: (.closedByThisBuild|length), external: (.externalDependencies|length)}'
curl -s "$BASE/vision/seasonal-outlook?county=Turkana&horizonDays=90" -H "$AUTH" | jq '{answer, droughtProbabilityPct, dataOrigin}'
curl -s "$BASE/vision/crop-recommendation?county=Turkana&crop=Maize" -H "$AUTH" | jq '{headline, recommendation, dataOrigin}'
curl -s "$BASE/vision/price-forecast?commodity=Maize" -H "$AUTH" | jq '{direction, expectedChangePct, dataOrigin}'
curl -s "$BASE/vision/credit-assessment" -H "$AUTH" | jq '{score, band, historicalYield, dataOrigin}'
curl -s "$BASE/vision/food-security-forecast" -H "$AUTH" | jq '{answer, weatherUsed, high: [.counties[]|select(.riskBand=="high")|.county]}'
curl -s "$BASE/vision/impact" -H "$AUTH" | jq '.metrics | map_values(.measured)'
```

All seven should report usable values, and all should still be
`validated: false`.

---

## 4. Phase B — Evidence-ready validation harness (not validation)

The goal is to produce **reviewable metrics**, not to declare success. Put the
harness in `backend/src/modules/vision/validation/` and write outputs to
`report/validation/`.

### B.1 Seasonal outlook backtest

The archive is real, so this is a genuine retrospective evaluation of the
*climatology method*.

```python
# backend/src/modules/vision/validation/backtest_seasonal.py
import json, statistics
import requests

LAT, LNG = -3.1167, 35.5667  # Turkana
URL = "https://archive-api.open-meteo.com/v1/archive"

def fetch(years=10):
    r = requests.get(URL, params={
        "latitude": LAT, "longitude": LNG,
        "start_date": "2016-01-01", "end_date": "2025-12-31",
        "daily": "precipitation_sum", "timezone": "Africa/Nairobi",
    }, timeout=60)
    r.raise_for_status()
    return r.json()["daily"]

def window_total(days, start):
    return sum(days["precipitation_sum"][start:start + 90])

def backtest():
    days = fetch()
    n = len(days["time"])
    outcomes, probs = [], []
    for cut in range(365 * 5, n - 90 - 365, 90):       # walk forward
        history = days["time"][:cut]
        obs = window_total(days, cut)
        # Empirical drought probability from the prior 5 years, same window.
        prior = []
        for y in range(5):
            idx = cut - 365 * (y + 1)
            if idx >= 0:
                prior.append(window_total(days, idx))
        if len(prior) < 3:
            continue
        med = statistics.median(prior)
        p_drought = sum(1 for v in prior if v < 0.75 * med) / len(prior)
        probs.append(p_drought)
        outcomes.append(1 if obs < 0.75 * med else 0)

    brier = sum((p - o) ** 2 for p, o in zip(probs, outcomes)) / len(outcomes)
    base = sum(outcomes) / len(outcomes)
    brier_base = sum((base - o) ** 2 for o in outcomes) / len(outcomes)
    return {
        "samples": len(outcomes),
        "drought_base_rate": round(base, 3),
        "brier": round(brier, 3),
        "brier_baseline": round(brier_base, 3),
        "skill_vs_baseline": round(1 - brier / brier_base, 3) if brier_base else None,
        "validationStatus": "in_review",
        "note": "Retrospective climatology skill only; not a seasonal forecast validation.",
    }

if __name__ == "__main__":
    print(json.dumps(backtest(), indent=2))
```

Run it and publish the JSON plus the script hash:

```bash
python backend/src/modules/vision/validation/backtest_seasonal.py \
  > report/validation/seasonal-outlook.json
```

Interpretation rule: if Brier ≥ baseline, say so. A negative
`skill_vs_baseline` is a valid, honest result.

### B.2 Crop recommendation evaluation (mock trial plots)

Because no real trial plots exist, this step is explicitly a **method test**.

Mock file `report/validation/mock-trial-plots.csv`:

```csv
county,crop,rainfall_mm,max_temp_c,observed_yield_kg_ha
Turkana,Sorghum,180,39,950
Turkana,Maize,180,39,410
Nakuru,Millet,420,30,1050
Nakuru,Maize,420,30,2450
```

Script: run the same ranking formula, then compute rank correlation between
predicted score and observed yield, and a “regret” (best crop yield minus
recommended crop yield). Report both. If the mock data disagrees with the
recommendation, report the disagreement — do not tune until it “passes”.

### B.3 Price direction evaluation

Backtest on the real asking-price history (plus the mock series) with a rolling
origin: fit on months 1..t, predict t+1, record error.

```python
metrics = {"mape": ..., "mae_per_kg": ..., "directional_hit_rate": ..., "samples": ...}
```

### B.4 Credit indicator evaluation

Build a mock labelled set (`repaid`, `defaulted`) and report:

- AUC and calibration by band (`strong`, `fair`, `developing`, `limited`).
- Approval-rate parity across county, gender and farm-size bands.
- A confusion matrix at the proposed cut-off.

This is a **fairness/monitoring template**, not a fairness certification.

### B.5 Claim assessment evaluation

Use historical weather windows where an event is known (mock labels) and report
sensitivity, specificity and false-alarm rate for each trigger type. State
clearly that field-level loss was not measured.

### B.6 Evidence packet

Produce `report/validation/README.md` containing, per model:

```text
model name + version
method summary
data window and sample size
metrics + confidence intervals
known failures and subgroup results
who ran it, when, on what commit
validationStatus: in_review
what a reviewer must confirm
```

Only a named reviewer can move `validationStatus` to `validated`.

---

## 5. Phase C — Adapter contracts with mock providers

Add interfaces first, mock implementations second, real implementations last.
Every mock response carries `provenance: "mock"`.

### C.1 Satellite adapter

Create `backend/src/integrations/satellite/satellite.types.ts`:

```ts
export interface NdviReading {
  date: string;
  meanNdvi: number;
  cloudCoverPct: number;
  provenance: "live" | "mock";
  validated: boolean;
}

export interface SatelliteAdapter {
  readonly name: string;
  readonly available: boolean;
  ndviForPolygon(input: {
    geojson: unknown;
    from: string;
    to: string;
  }): Promise<NdviReading[]>;
}
```

Mock provider fixture `backend/src/integrations/satellite/mock-satellite.fixture.json`:

```json
{
  "provenance": "mock",
  "validated": false,
  "note": "Fixture data for wiring only. Not an Earth-observation measurement.",
  "readings": [
    { "date": "2026-06-30", "meanNdvi": 0.31, "cloudCoverPct": 8 },
    { "date": "2026-09-30", "meanNdvi": 0.27, "cloudCoverPct": 14 },
    { "date": "2026-12-31", "meanNdvi": 0.42, "cloudCoverPct": 10 }
  ]
}
```

Wire it behind `VISION_MOCK_SATELLITE=true` and expose
`GET /api/vision/satellite/:projectId/ndvi`. The response must include:

```json
{
  "provider": "mock",
  "dataOrigin": "mock",
  "validated": false,
  "satelliteVerification": "mock_only",
  "caveats": [
    "Fixture values are not imagery.",
    "No cloud masking, tiling, atmospheric correction or polygon rasterisation is performed.",
    "Real use requires Sentinel Hub / Copernicus credentials and a validated NDVI→biomass method."
  ]
}
```

**Do not** change the claim assessment’s `satelliteVerification` from
`"unavailable"` to `"verified"` when the mock provider is on. At most it can
read `"mock_only"`.

### C.2 Carbon registry adapter

`backend/src/integrations/registry/registry.types.ts`:

```ts
export interface RegistryRecord {
  registryName: string;
  registryId: string;
  projectId: string;
  tonnes: number;
  status: "registered" | "retired";
  provenance: "live" | "mock";
  verifiedByApi: boolean;
}

export interface CarbonRegistryAdapter {
  readonly name: string;
  readonly available: boolean;
  lookup(projectId: string): Promise<RegistryRecord | null>;
}
```

Mock fixture:

```json
{
  "registryName": "Mock Registry",
  "registryId": "MOCK-KE-2026-0001",
  "projectId": "mock-project-1",
  "tonnes": 42.5,
  "status": "registered",
  "provenance": "mock",
  "verifiedByApi": false
}
```

Keep the existing manual `POST /climatecarbon/credits/:id/register`. A mock
adapter can populate `metadata.registryCheck` with
`"mock_fixture_not_api_verified"` — never `"api_verified"`.

### C.3 Government feed adapter

`backend/src/integrations/gov-feed/gov-feed.types.ts` with a `CountyBulletin`
shape. Mock NDMA-style fixture:

```json
{
  "source": "Mock NDMA bulletin",
  "provenance": "mock",
  "issuedAt": "2026-12-01",
  "counties": [
    { "county": "Turkana", "foodSecurityPhase": 4, "score": 88, "drivers": ["below-normal rains", "livestock disease"] },
    { "county": "Machakos", "foodSecurityPhase": 2, "score": 58, "drivers": ["delayed onset"] },
    { "county": "Nakuru", "foodSecurityPhase": 1, "score": 32, "drivers": ["near-normal rainfall"] }
  ]
}
```

Importer maps phase→score and upserts `CountyFoodSecurityScore` with
`metadata.provenance: "mock_gov_feed"` and `metadata.sourceIssuedAt`. Expose it
as an admin-only `POST /api/integrations/gov-feed/import` and label imported
rows as manual/mock in the UI.

### C.4 Payment and decision adapters

The M-Pesa simulator already exists. Do not add a “mock licensed lender”
adapter that approves credit. Instead add a **decision record** contract:

```ts
interface FinanceDecision {
  applicationId: string;
  decision: "approve" | "decline" | "refer";
  decidedBy: string;        // human reviewer id
  partnerName: string;
  decisionSource: "human" | "external_partner";
  provenance: "mock" | "live";
  rationale: string;
}
```

Mock data may populate `provenance: "mock"` demo decisions for the UI. The API
must keep `notLenderDecision: true` on the indicator and must not claim a
licensed decision.

---

## 6. Phase D — Scale rehearsal (mock tenants, not scale evidence)

The schema is already multi-tenant. What is missing is evidence that it behaves
under load and across countries.

### D.1 Seed mock tenants in several countries

```ts
// backend/prisma/seed-scale-mock.ts (excerpt)
const countries = ["KE", "TZ", "UG", "RW", "ZM", "GH"];
for (const country of countries) {
  for (let i = 0; i < 50; i++) {
    const org = await prisma.organization.create({
      data: { name: `Mock ${country} Coop ${i}`, kind: "farmer", country },
    });
    // create 20 farmers per org, each with a farm and one field,
    // all metadata { demo: true, provenance: "mock" }
  }
}
```

### D.2 Load test

Use k6 or autocannon against a staging instance, not production:

```bash
k6 run tests/load/vision-read.js   # targets /vision/alignment, /vision/impact, /vision/seasonal-outlook
```

Publish p50/p95/p99 latency and error rate at stated concurrency. This is a
**rehearsal**, not proof of five million farmers or twenty countries.

### D.3 Country readiness checklist (mock)

For each mock country record, complete: currency, language, county list, data
protection contact, support hours, escalation path. Mark the row
`operationalAcceptance: "not_started"` until a real country lead signs it.

---

## 7. Phase E — Replace the “99.99% accuracy” claim with measured facts

There is no universal accuracy number for a platform with many models. Do this
instead:

1. Publish per-model metrics from Phase B, each with sample size and interval.
2. Add a `modelMetrics` block to `/api/vision/alignment` reading
   `report/validation/*.json`.
3. State openly when a model is worse than its baseline.
4. Delete any sentence anywhere that implies a single platform-wide accuracy
   figure.

Suggested table for the status page:

| Model | Metric | Sample | Result | Baseline | Status |
| --- | --- | --- | --- | --- | --- |
| Seasonal outlook | Brier | 40 windows | e.g. 0.21 | 0.24 | in review |
| Price direction | directional hit rate | 24 months | e.g. 0.58 | 0.50 | in review |
| Credit indicator | AUC | 200 mock labels | e.g. 0.71 | 0.50 | in review |
| Claim trigger | sensitivity | 30 events | e.g. 0.80 | — | in review |

---

## 8. Phase F — What mock data cannot close (hard stop)

These rows must stay `partial`, `external_required`, or `not_claimed` even after
every step above:

| Vision row | Why mock data cannot close it | Real requirement |
| --- | --- | --- |
| Independently validated models | A mock label set is not an evaluation population | Time-separated, geographically representative validation + named reviewer |
| Satellite verification of loss | A fixture is not imagery | Sentinel Hub/Copernicus contract, imagery pipeline, validated method |
| Carbon registry verification | A typed registry ID is not an API check | Registry partner API + independent audit |
| Licensed lending / insurance / settlement | Mock decisions confer no authority | Licence, product terms, disclosures, regulator review, reconciled settlement |
| Official government / met feeds | A mock bulletin is not an official feed | Data-sharing agreement and authority sign-off |
| Farmer income outcome | Mock repayments are not income | Independent impact evaluation with baseline |
| 5M farmers / 20 countries | Mock tenants are not users | Production deployment and audited counts |
| 99.99% availability | A load test is not an SLO history | Production monitoring over time |
| Fairness / adverse-impact sign-off | A template run is not certification | Legal and fair-lending review on real populations |

If any of these rows is changed to `verified: true` on the strength of mock
data, the honesty register has been violated. Treat that as a release blocker.

---

## 9. Acceptance checklist (copy into the PR)

```markdown
## Mock-complete checklist
- [ ] Harvest records exist with `provenance: mock`; credit assessment reports historical yield.
- [ ] Price history produces a forecast direction; still labelled asking prices.
- [ ] County assessments produce a weather-adjusted food-security forecast.
- [ ] Rainfall-deficit and heat claims can each be shown meeting and missing their trigger.
- [ ] Carbon lifecycle reaches `retired` through a labelled mock registry entry.
- [ ] `GET /vision/aid-targeting` ranks counties and splits a stated budget.
- [ ] `CropProductionRecord` + `GET /vision/production-forecast` return a trend forecast.
- [ ] Mock satellite adapter returns fixture NDVI and says `satelliteVerification: "mock_only"`.
- [ ] Mock government feed importer upserts labelled county assessments.
- [ ] Every new response includes `dataOrigin`, `validated`, and caveats.
- [ ] `/vision` page shows a `mock` badge wherever mock data is used.

## Evidence-ready checklist
- [ ] Seasonal backtest JSON published with sample, Brier and baseline.
- [ ] Crop ranking evaluated against mock trial plots with regret reported.
- [ ] Price direction backtested with MAPE and directional hit rate.
- [ ] Credit indicator AUC, calibration and subgroup parity computed.
- [ ] Claim trigger sensitivity/specificity computed on labelled windows.
- [ ] `report/validation/README.md` lists method, sample, metric, reviewer TODO.

## Do-not-claim checklist
- [ ] No `verified: true` was set using mock data.
- [ ] No "99.99%" accuracy or uptime sentence was added.
- [ ] No mock registry ID is presented as API-verified.
- [ ] No mock satellite fixture is presented as imagery.
- [ ] No mock aid plan is presented as an agency decision.
- [ ] No mock tenant count is presented as real users.
```

---

## 10. Suggested order and effort

| Order | Work | Why first | Rough effort |
| --- | --- | --- | --- |
| 1 | §3 mock data pack (A.1–A.5) | Makes every existing analysis demonstrable | 0.5–1 day |
| 2 | §3.6 NGO aid targeting endpoint | Closes one functional row | 0.5 day |
| 3 | §3.7 production forecast model + endpoint | Closes one functional row | 1 day |
| 4 | §5.1–5.3 mock adapters (satellite, registry, gov feed) | Closes the wiring rows without overclaiming | 1–2 days |
| 5 | §4 validation harness | Moves evidence gaps to `in_review` | 2–3 days |
| 6 | §6 scale rehearsal | Produces honest load numbers | 1–2 days |
| 7 | §8 external partner work | The only path to `verified` | Weeks–months, commercial |

---

## 11. Files to touch (map)

| Change | File |
| --- | --- |
| Mock seed data | `backend/prisma/seed-demo-vision.ts` (new) |
| Production model | `backend/prisma/schema.prisma`, new migration |
| Aid targeting | `backend/src/modules/vision/vision.service.ts`, `vision.controller.ts` |
| Satellite adapter | `backend/src/integrations/satellite/*` (new), `integrations.module.ts` |
| Registry adapter | `backend/src/integrations/registry/*` (new) |
| Gov feed adapter | `backend/src/integrations/gov-feed/*` (new) |
| Validation harness | `backend/src/modules/vision/validation/*` (new) |
| Load test | `tests/load/vision-read.js` (new) |
| Mock badge | `apps/web/src/components/DataModeNotice.tsx` |
| Vision UI | `apps/web/src/app/vision/page.tsx` |
| Evidence packet | `report/validation/README.md` (new) |
| Honest status | `docs/vision-alignment.md`, `docs/claims-and-evidence.md` |

---

## 12. Final statement to keep in the docs

After this plan is executed, the correct description is:

> ClimateOS Africa now demonstrates the full vision workflow end to end on
> clearly labelled mock data, and publishes reviewable evaluation metrics for
> each analytical model. It is **not** a validated prediction system, a
> licensed financial provider, a carbon registry, or a continental deployment.
> Those statuses require independent validation, partner credentials, legal
> authorisation and a real user base, none of which mock data can provide.

That is the truthful “remaining %”: the code can reach 100% demonstrable, but
the evidence can only reach 100% when the external requirements in §8 are
signed. Do not merge the two numbers.
