# ClimateOS AI Engine

The AI Engine is the inference layer of ClimateOS Africa. It is deliberately
dependency-free: every model exposes a stable `score(...) -> Prediction`
contract, so a rules model can be swapped for a trained scikit-learn / PyTorch
artefact without changing callers.

## Domains

| Folder | Models | Purpose |
| --- | --- | --- |
| `climate-ai` | `DroughtPredictor`, `FloodPredictor`, `RainfallPredictor`, `RiskPredictor` | Seasonal drought, flood exposure, dekadal rainfall and composite risk |
| `agriculture-ai` | `YieldPredictor`, `CropAdvisor`, `DiseaseDetector`, `PestDetector` | Yield, planting windows, disease and pest pressure |
| `finance-ai` | `CreditScoreModel`, `FraudDetection`, `InsuranceRisk` | Credit scoring, payment anomaly and insurance risk |
| `carbon-ai` | `CarbonEstimator`, `TreeHealthAnalyzer`, `ForestAnalyzer` | CO2e estimation, tree health and forest condition |
| `market-ai` | `DemandForecaster`, `PriceForecaster`, `BuyerMatcher` | Demand index, next price and buyer match strength |
| `copilot-ai` | planner, climate, farmer, government, finance agents | Persona copilots grounded in the domain system of record |

## Run the tests

```bash
python ai-engine/run_tests.py
# === RESULTS: 22/22 passed, 0 failed ===
```

## Run the inference service

```bash
python ai-engine/serve.py --port 8100
```

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/health` | GET | Liveness and model count |
| `/models` | GET | Model catalog (`name`, `model`, `domain`, `status`) |
| `/copilot` | GET | Available copilot personas |
| `/predict/{name}` | POST | Run a model with JSON kwargs |
| `/copilot/{persona}` | POST | `{ "question": "...", "context": {} }` |

Example:

```bash
curl -X POST http://localhost:8100/predict/drought \
  -H "Content-Type: application/json" \
  -d '{"rainfall_mm":12,"soil_moisture":18,"temperature_c":34,"ndvi":0.25}'
```

```json
{"model":"DroughtPredictor","score":66.1667,"label":"warning","drivers":[]}
```

## Wiring to the platform

The NestJS API remains the single product API. `/api/climateai/advise` already
serves weather-grounded advice and falls back to rules. Point the backend at
this service by setting `AI_ENGINE_URL=http://localhost:8100`; when the URL is
absent or unreachable the backend keeps its internal rules adapter, so the
platform never hard-depends on the AI Engine being up.

## Extending a model

1. Keep the class name and `score(...)` signature.
2. Return the shared `Prediction(model, score, label, drivers)` dataclass.
3. Add the key to `registry.CATALOG` and a sample to `run_tests.py`.
4. If the model needs trained weights, load them from a `models/` folder and
   fail closed to the rules implementation when the artefact is missing.
