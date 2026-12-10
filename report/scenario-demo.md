# ClimateOS Africa — end-to-end farmer scenario demo

**Generated:** 8 December 2026  
**Tenant:** `org_demo_ke` (seeded sandbox tenant)  
**Environment:** production web build on `http://localhost:3020`, NestJS API on `http://localhost:4000/api`, temporary PostgreSQL cluster on port `5434`  
**Machine-readable evidence:** [`scenario-run.json`](scenario-run.json) — 188 API calls, 82 writes, full role/session log and record IDs

> **Honesty statement.** The farm, livestock, policy, claim, wallet, market, logistics, water, carbon, community and county records in this report are **real records in the running demo tenant**, created through the public API with the demo accounts. They are **not production records**. Insurance underwriting, claim decisions and settlement are **simulated partner decisions** recorded in the tenant; ClimateOS is **not connected to a real insurer ledger, bank, M-Pesa or carbon registry**. Every screen that touches simulated money or partner decisions says so. Values are scenario values, not measured outcomes.

---

## 1. What this demo proves

This is a single farmer journey carried across all 12 connected modules. Wanjiku Kamau starts with records, receives a climate shock, files an insurance claim after a catastrophe, is compensated in the recorded wallet, and then uses the rest of the platform to recover.

The journey demonstrates:

1. **A farmer can build a usable record**: farm, five crop/poultry fields, individual animals and herds.
2. **The platform turns records into warnings**: county observations, a crop-stress prediction, and drought / heat-stress / water-shortage alerts.
3. **Insurance can be applied for and issued through the platform**: an application record and an active partner policy for a multi-peril bundle.
4. **A catastrophe becomes an evidence-backed claim**: maize destroyed, cattle dead, poultry house damaged, with a claim for each loss.
5. **Compensation is traceable to a wallet**: a KES 200,000 compensation credit and a KES 55,000 replanting debit, with a before/after balance.
6. **Recovery continues across the other modules**: a buyer contract, transport and cold chain, water rationing, carbon MRV, cooperative learning, a county emergency response, and a cross-module AI advisory.

---

## 2. How to read the data

| Layer | Status in this demo | Meaning |
| --- | --- | --- |
| Farm, field, animal, herd records | **Real tenant records** | Created through the API by the farmer role; persisted in PostgreSQL. |
| Alerts, observations, prediction | **Real tenant records, operator-entered** | Created by the county/admin demo roles. Not an official warning feed and not a validated model. |
| Insurance application and policy | **Real records; simulated underwriting** | The insurer demo role recorded the decision. Pricing and cover are scenario values. |
| Claims | **Real records; simulated adjudication** | The claim status is what the partner demo role reported. No loss adjuster or insurer system is connected. |
| Wallet and transactions | **Ledger records; simulated settlement** | Balances update in the tenant ledger. No real money moves. |
| Market, logistics, community | **Real records; no settlement** | Listings, orders, bookings and courses are records. Payment, escrow and delivery proof are not connected. |
| Carbon measurement, credit, registry | **Real records; internal MRV + simulated registry** | The verifier role verified the measurement. Registry details were entered manually; no registry API was queried. |
| County response | **Real tenant records** | Planning records in the demo tenant, not official county data. |
| ClimateAI advisory | **Rules-based fallback** | The call returned `source: "rules"` with Open-Meteo weather context; no validated ML model was executed. |

---

## 3. Cast and starting position

### Demo roles used

| Actor | Account | Role | Used for |
| --- | --- | --- | --- |
| Wanjiku Kamau | `farmer@climateos.africa` | farmer | Farm records, policies, claims, wallet, market, logistics, water, carbon, community |
| Nakuru County | `county@climateos.africa` | government | Weather observations, alerts, county response |
| Partner insurer | `insurer@climateos.africa` | insurer | Policy issuance and claim decision records |
| Independent verifier | `verifier@climateos.africa` | verifier | Carbon measurement verification and registry record |
| Buyer / processor | `agri@climateos.africa` | agribusiness | Contracted bean order |
| Platform operator | `admin@climateos.africa` | admin | Prediction record, wallet compensation posting |

### Starting records already in the tenant

- Farmer profile: **Wanjiku Kamau**, Nakuru, 4.2 ha, primary crop maize, stored credit score **712**.
- Wallet `wallet_demo_wanjiku`: **KES 17,500**.
- Existing drought policy: KES 45,000 cover, KES 1,800 premium, active.
- Existing approved input loan: KES 25,000.
- Existing drought alert, water-risk record and carbon project from the seed.

This demo adds a **5 ha mixed farm** with separate maize, bean, vegetable, poultry and fodder fields so the shock can affect several enterprises at once.

---

## 4. Scenario at a glance

| # | Actor | Event | Evidence |
| --- | --- | --- | --- |
| 1 | Farmer | Registers **Wanjiku Mixed Farm**, Nakuru, 5 ha | Farm record |
| 2 | Farmer | Maps 5 fields: maize 2.0 ha, beans 1.2 ha, vegetables 0.6 ha, poultry 0.2 ha, fodder 0.8 ha | Field records |
| 3 | Farmer | Registers 6 individual animals and 3 herds (6 cattle, 12 goats, 120 poultry) | Animal and herd records |
| 4 | County / platform | Records dry-spell observations, a severe crop-stress prediction (84/100) and drought, heat-stress and water alerts | Observation, prediction, alert records |
| 5 | Farmer | Applies for a multi-peril bundle: maize, cattle and poultry house | Policy application |
| 6 | Insurer | Issues active cover: KES 390,000 bundle, KES 10,500 premium | Policy records |
| 7 | Farmer | Reports the catastrophe: 1.8 ha maize destroyed, 6 cattle dead, poultry house damaged | Claim records with evidence references |
| 8 | Insurer | Records decisions: maize KES 140,000 paid, cattle KES 60,000 paid, poultry KES 30,000 approved | Claim records |
| 9 | Platform | Posts KES 200,000 compensation to the wallet and a KES 55,000 replanting debit | `INS-PAYOUT-2026-001`, `REPLANT-2026-001` |
| 10 | Farmer / buyer | Lists 900 kg beans and contracts them to East Africa Processors | Listing and accepted order |
| 11 | Farmer | Books truck, warehouse and cold room; records inventory and temperature | Logistics records |
| 12 | Farmer | Activates a water plan: risk 82/100, drip irrigation, 5,000 m³ allocation | Water records |
| 13 | Verifier | Verifies 18.5 tCO₂e and registers a carbon credit | Measurement and credit records |
| 14 | County | Activates the drought/heat emergency plan and allocates water trucking and 8 t feed | County response records |
| 15 | Platform | Generates a cross-module advisory from the farm, weather, water and insurance context | AI prediction response |

> Note: the events are listed in narrative order. The underlying records were created in one scripted run on 8 December 2026; the story dates inside the scenario (for example “21 days without rain”) are scenario metadata, not live weather history.

---

## 5. Module-by-module walkthrough

### 5.1 ClimateShield — the farmer’s farm records

Wanjiku registers a 5 ha mixed farm and splits it into five fields so each enterprise can be tracked separately. This is the foundation every other module reads from.

**What the farmer sees:** the farm list with the new **Wanjiku Mixed Farm** (5 ha, Nakuru) alongside the original plot, the field mapper showing the five crop/poultry fields, and the farmer profile.

![Farm management showing Wanjiku Mixed Farm](screenshots/scenario-01-farm-records.jpg)

*Farm management: the new 5 ha farm appears as a tenant record. The page states that boundary mapping and land-title checks are not connected.*

![Field mapper showing five fields](screenshots/scenario-02-fields.jpg)

*Field mapper: maize, beans, vegetables, poultry and fodder are separate fields. Field attributes are records, not surveyed polygons.*

![Farmer profile](screenshots/scenario-03-farmer-profile.jpg)

*Farmer profile: Wanjiku Kamau, Nakuru, 4.2 ha profile, primary crop maize. The profile is separate from the new 5 ha farm record.*

**Honesty label:** farm and field records are real tenant records; land ownership, GPS polygons and satellite boundary detection are not verified.

---

### 5.2 ClimateLivestock — animals and herds

The farm keeps 6 cattle, 12 goats and 120 poultry. Six individual animals are tagged for treatment and insurance, and three herds carry the flock-level counts.

**What the farmer sees:** tagged animals with species, breed and health status in the live records table. The herd counts (6 cattle, 12 goats, 120 poultry) are stored against the same farm.

![Livestock live records](screenshots/scenario-04-livestock-records.jpg)

*ClimateLivestock live records: `KE-NKR-041` and `KE-NKR-042` (Friesian cattle), three Galla goats, and the Kienyeji poultry batch. The upper registry panel is explicitly labelled sample/example content.*

**Honesty label:** animal and herd counts are self-reported records. Veterinary diagnosis, vaccination proof and movement permits are not connected.

---

### 5.3 ClimatePulse — the climate shock

Nakuru County records three observations: rainfall **2.1 mm**, maximum temperature **38.4 °C**, and soil moisture **18%**. A severe crop-stress prediction scores **84/100** over a 14-day horizon. Three alerts follow:

- **Drought — warning:** 21 days without effective rain; maize wilting, pasture short.
- **Heat stress — emergency:** midday temperatures near 38 °C for poultry and cattle.
- **Water shortage — warning:** borehole and river levels falling; ration irrigation.

![ClimatePulse alerts](screenshots/scenario-05-climate-alerts.jpg)

*ClimatePulse: the scenario alerts are visible alongside the seeded advisory. Alerts are operator records, not an official warning feed.*

![ClimatePulse alert dashboard](screenshots/scenario-06-climate-dashboard.jpg)

*Alert dashboard: drought, heat-stress and water-shortage alerts with county and issue time.*

**Honesty label:** the prediction is a rules-on-observations screening record and is marked unvalidated. It is decision support, not a forecast guarantee.

---

### 5.4 ClimateInsurance — applying for and issuing cover

The farmer’s application is recorded as an **applied** multi-peril bundle. The insurer demo role then records the issued cover:

| Product | Cover (KES) | Premium (KES) | Status |
| --- | ---: | ---: | --- |
| Multi-peril bundle: maize, cattle, poultry house | 390,000 | 10,500 | active |
| Crop — maize | 180,000 | 4,500 | active |
| Livestock — cattle (6) | 120,000 | 3,600 | active |
| Property — poultry house and equipment | 90,000 | 2,400 | active |

The bundle cover equals the sum of the three product lines (180,000 + 120,000 + 90,000 = 390,000).

![Insurance policies](screenshots/scenario-07-insurance-policies.jpg)

*ClimateInsurance live records: active maize cover with a link to the live claim records.*

![Finance insurance records](screenshots/scenario-08-finance-policies.jpg)

*ClimateFinance insurance records: the farmer’s **applied** bundle and the insurer’s **active** bundle, plus the seeded drought policy.*

**Honesty label:** the application and policy are real records. Underwriting, pricing and issuance are the insurer’s simulated decision; ClimateOS does not bind cover.

---

### 5.5 The catastrophe, the claim and the compensation

This is the core of the scenario.

**The loss event (scenario):** a hail and flash-flood event follows the dry spell. It destroys **1.8 ha of maize**, kills **6 cattle** through heat stress and contaminated water, and damages the **poultry house roof and two water tanks**. The farmer attaches evidence references to each claim.

**Claim records created:**

| Loss | Amount (KES) | Status | Evidence reference |
| --- | ---: | --- | --- |
| Maize destroyed (1.8 ha) | 140,000 | **paid** | `scenario://evidence/maize-hail-survey-01` |
| Cattle deaths (6) | 60,000 | **paid** | `scenario://evidence/cattle-postmortem-01` |
| Poultry house and tanks | 30,000 | **approved** | `scenario://evidence/poultry-house-quote-01` |
| Bean field waterlogging | 18,000 | **submitted** | `scenario://evidence/beans-flood-photo-01` |

![Live insurance claims](screenshots/scenario-09-claims.jpg)

*Live claims page: paid, approved and submitted claims with amounts and reasons. This page was added during this work because the module previously surfaced policies but not claims.*

**Compensation posted to the recorded wallet:**

| Entry | Kind | Amount (KES) | Reference |
| --- | --- | ---: | --- |
| Claim compensation (maize + cattle) | credit | 200,000 | `INS-PAYOUT-2026-001` |
| Replanting inputs and poultry repair | debit | 55,000 | `REPLANT-2026-001` |

**Wallet balance:** KES **17,500** before → KES **217,500** after compensation → KES **162,500** after the replanting debit.

![Wallet balance](screenshots/scenario-10-wallet.jpg)

*Wallet: KES 162,500 after the compensation credit and replanting debit. The page labels the ledger as simulated.*

![Transactions](screenshots/scenario-11-transactions.jpg)

*Transactions: the KES 200,000 credit and KES 55,000 debit are traceable by reference. Settlement is explicitly not connected.*

**Claim lifecycle represented in the records:** `submitted → under_review → approved → paid`. The paid claim metadata stores the timeline, the simulated underwriter and `settlement: "simulated_no_ledger"`. The approved poultry claim is deliberately left at **approved** to show an in-progress state rather than presenting every claim as paid.

**Honesty label:** ClimateOS did not inspect the loss, approve cover or move real money. The insurer demo role recorded decisions; the platform recorded the payout in its own ledger.

---

### 5.6 ClimateFinance — liquidity after the loss

Beyond insurance, the farmer has:

- an existing approved input loan of KES 25,000;
- a new **post-loss recovery loan** of KES 60,000, approved at 8.5% over 9 months against the recorded farm, insurance and repayment history (simulated lender decision);
- an indicative credit indicator of **712 / fair**, based on the stored profile score, 2 active loan records, 0 overdue records and 2 active insurance records.

![Finance loans](screenshots/scenario-12-finance-loans.jpg)

*ClimateFinance live loan records. The recovery loan is a record; the decision is simulated and no funds were disbursed.*

![Indicative credit indicator](screenshots/scenario-13-credit-score.jpg)

*Credit indicator: explicit “not a lender decision”, fairness testing and human review caveats.*

**Honesty label:** the credit indicator is not a trained credit model or a lender decision. Loan records do not imply disbursement.

---

### 5.7 ClimateMarket — selling the salvaged harvest

The flood spared part of the bean plot. The farmer lists **900 kg of Grade 1 Rosecoco beans at KES 130/kg**. East Africa Processors accepts the order.

![Marketplace listing](screenshots/scenario-14-marketplace.jpg)

*Marketplace: the 900 kg bean listing is visible with the seeded listings.*

![Market contracts](screenshots/scenario-15-market-contracts.jpg)

*Contracts: the 900 kg order at KES 130/kg is accepted. Terms are recorded; signature, escrow and delivery proof are not connected.*

**Honesty label:** quantity, quality and ownership are self-reported. A contract record is not proof that delivery or payment occurred.

---

### 5.8 ClimateLogistics — moving and storing produce

The farmer books a 5-tonne truck from the farm to the Nakuru Cooperative Warehouse, reserves dry storage, moves 1,200 kg of salvaged maize into inventory, books cold storage for vegetables, records a **4.2 °C** cold-room reading, and schedules and tracks the bean delivery.

![Logistics](screenshots/scenario-16-logistics.jpg)

*ClimateLogistics live records: the scheduled truck booking from Wanjiku Mixed Farm to the cooperative warehouse.*

**Honesty label:** bookings and GPS points are records. Fleet telematics, proof of delivery and carrier settlement are not connected.

---

### 5.9 ClimateWater — rationing through the dry spell

The water module records:

- a **high** water-risk analysis for Nakuru, score **82/100**;
- 320 m³ of completed drip irrigation on the surviving maize block;
- a borehole yield of **1.8 m³/h** at 90 m depth (down from 2.6 m³/h);
- an approved **5,000 m³** emergency allocation;
- a 78% probability of shortage over 30 days and a 4,200 m³ demand forecast.

![Water risk](screenshots/scenario-17-water.jpg)

*ClimateWater live records: the scenario risk (Nakuru 82, high) appears above the seeded watch record.*

**Honesty label:** monitoring and risk scores are tenant records. River, dam and borehole telemetry is simulated; the risk method is rules-based.

---

### 5.10 ClimateCarbon — verifying the recovery

The farmer registers **Wanjiku agroforestry and soil carbon** (3.2 ha, AR-AMS0007) and 12 sample tree records representing 120 planted trees. A measurement of **18.5 tCO₂e** is recorded, then independently verified by the verifier role. A credit is prepared and registered as `SIM-VCS-2026-WANJIKU-001`.

![Carbon projects](screenshots/scenario-18-carbon-projects.jpg)

*ClimateCarbon projects: the Wanjiku agroforestry project is in verification status.*

![Measurement verification](screenshots/scenario-23-carbon-verification.jpg)

*Verifier view: the 18.5 tCO₂e measurement is verified. The page states that internal verification is not registry issuance.*

![Carbon projects for verifier](screenshots/scenario-24-carbon-projects.jpg)

*Verifier project view.*

**Honesty label:** the registry name and ID are a **simulated manual record** (`registryCheck: manual_record_not_api_verified`). No registry API was queried, and a measurement alone is not a tradable credit.

---

### 5.11 ClimateCommunity — cooperative support

The farmer joins the **Nakuru Smallholder Cooperative** (240 members), completes the course **“Climate-smart maize and poultry resilience”**, posts a peer discussion on poultry heat stress, and accesses a quoted group poultry cover and an open KES 150,000 replanting fund.

![Community](screenshots/scenario-19-community.jpg)

*ClimateCommunity live records: the cooperative with 240 members.*

**Honesty label:** group products are quoted records. Enrolment and discussion content are self-reported.

---

### 5.12 ClimateGov — the county response

Nakuru County records:

- climate score **68**, food-security score **61**, resilience score **57**;
- an active **“Nakuru drought and heat emergency response 2026”** plan;
- resource allocations of **12 water-trucking trips** and **8 tonnes of livestock feed**;
- a humanitarian target of **3,200 people**;
- an economic-impact forecast of **−2.4%** agricultural output;
- an active drought-resilient fodder and water adaptation plan.

![County response](screenshots/scenario-21-county-response.jpg)

*ClimateGov: the county climate score (Nakuru 68) and the wider county list.*

![County pulse maps](screenshots/scenario-22-county-pulse-maps.jpg)

*County ClimatePulse view used by the government role.*

**Honesty label:** county scores, plans and allocations are tenant records created by the county demo account. They are not official government data.

---

### 5.13 ClimateAI — the cross-module advisory

The advisory call used the farm context (Nakuru, maize) and the active drought/heat alerts. It returned:

> “For maize in Nakuru: Soil moisture is low at 9%. Irrigate early in the morning and mulch to keep the soil cool… keep monitoring the forecast and act before the next rain.”

The response reported `source: "rules"`, drivers `weather:open-meteo` and `climateos-rules-v1`, and confidence **0.64**.

![ClimateAI models](screenshots/scenario-20-ai-models.jpg)

*ClimateAI: the model registry, including models that are not loaded. The advisory used the rules fallback, not a validated ML model.*

**Honesty label:** no accuracy figure is claimed. Several listed models are `not_loaded`; the scenario advisory came from the rules engine plus weather context.

---

## 6. Financial summary

| Item | Amount (KES) | Status |
| --- | ---: | --- |
| Multi-peril bundle cover | 390,000 | active record |
| Annual bundle premium | 10,500 | active record |
| Crop cover / premium | 180,000 / 4,500 | active record |
| Livestock cover / premium | 120,000 / 3,600 | active record |
| Property cover / premium | 90,000 / 2,400 | active record |
| Maize loss claim | 140,000 | paid (simulated) |
| Cattle loss claim | 60,000 | paid (simulated) |
| Poultry house claim | 30,000 | approved (simulated, awaiting payout) |
| Bean loss claim | 18,000 | submitted |
| Compensation credit | 200,000 | posted to ledger |
| Replanting debit | 55,000 | posted to ledger |
| Wallet before / after | 17,500 → 162,500 | ledger record |
| Recovery loan | 60,000 | approved record (not disbursed) |

The paid claims total **KES 200,000**, which matches the compensation credit exactly.

---

## 7. What is live, simulated, manual or unavailable

| Capability | State in this demo |
| --- | --- |
| Auth, tenant isolation, role permissions | **Live** in the running app |
| Farm, field, animal, herd, policy, claim, wallet, market, logistics, water, carbon, community, county records | **Live tenant records** |
| Weather context | **Live** Open-Meteo call where available; otherwise rules fallback |
| Crop-stress prediction | **Rules-based**, explicitly unvalidated |
| Insurance underwriting and claim adjudication | **Simulated** partner decisions recorded by the insurer demo role |
| Money movement / M-Pesa / bank settlement | **Not connected**; ledger only |
| Carbon registry | **Manual simulated record**; no registry API |
| Market settlement, escrow, delivery proof | **Not connected** |
| Land title, GPS polygon survey, satellite boundary detection | **Not connected** |
| Veterinary diagnosis, vaccination proof, movement permits | **Not connected** |
| Docker/Compose/Kubernetes runtime check | **Not run** in this environment |

---

## 8. Verification and reproduction

- Web app responded `200`; API health returned `{"status":"ok"}` before the scenario run.
- The scenario runner authenticated all six roles and made **188 API calls**, of which **82 were writes**.
- All 12 modules returned the new scenario records in their live tables.
- **26 screenshots** were captured with Playwright/Chrome at `1440×1000`: farmer, county, verifier and agribusiness sessions.
- The data is reproducible from a clean seeded tenant: the runner uses idempotency keys in record metadata where the model supports metadata, and reuses existing records on re-run.
- Full request/response evidence, role sessions, wallet before/after, record IDs and the 15-step timeline are in [`scenario-run.json`](scenario-run.json).

**Note on reruns:** `Farm` and `Field` do not have a `metadata` column, so a rerun against the same database would add another farm/field set unless the existing `Wanjiku Mixed Farm` record is reused by name. The published evidence JSON reflects a single clean run.

### Key record IDs

| Record | ID |
| --- | --- |
| Farm | `cmxe1txvc0022lq1z5y2v5ek9` |
| Multi-peril bundle policy | `cmxe1ty29003alq1zqosqu4pc` |
| Maize claim (paid) | `cmxe1ty4b003mlq1zmo6nwbgq` |
| Cattle claim (paid) | `cmxe1ty4l003olq1zudgaxzfn` |
| Poultry claim (approved) | `cmxe1ty4v003qlq1zyuvglyyy` |
| Compensation transaction | `INS-PAYOUT-2026-001` |
| Replanting transaction | `REPLANT-2026-001` |
| Bean listing | `cmxe1ty80003ylq1zc786dgls` |
| Bean order | `cmxe1ty8d0040lq1zjz9fzv0s` |
| Carbon project | `cmxe1tyds004slq1zpqc49sra` |
| Carbon measurement | `cmxe1tyi7005ilq1zve7c9cw3` |
| Carbon credit | `cmxe1tyix005llq1z9bb799p5` |
| Emergency plan | `cmxe1typ90066lq1zzccduj2s` |

---

## 9. What this scenario does not claim

- It does not claim that a real insurer approved or paid these claims.
- It does not claim that money reached a real wallet, bank or M-Pesa account.
- It does not claim that the carbon credit is tradable on a real registry.
- It does not claim that the buyer paid, the truck moved, or the county acted outside this tenant.
- It does not claim measured yield, loss-adjustment accuracy, model accuracy or production readiness.

What it does show is the product’s **end-to-end workflow** with consistent, tenant-scoped records: a farmer can see the farm, understand the shock, hold cover, file a loss, receive a recorded compensation, and continue recovery across all 12 modules — with every simulated boundary visible in the interface.
