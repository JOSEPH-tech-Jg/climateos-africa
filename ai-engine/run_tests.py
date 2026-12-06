"""Contract tests for the ClimateOS AI Engine.

Runs with the standard library only:
    python ai-engine/run_tests.py
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))

import registry  # noqa: E402
from copilot_loader import PERSONAS, load_agent  # noqa: E402

SAMPLES = {
    "drought": dict(rainfall_mm=12, soil_moisture=18, temperature_c=34, ndvi=0.25),
    "flood": dict(rainfall_mm=70, river_stage_m=5.2, soil_moisture=88),
    "rainfall": dict(history_mm=[12, 18, 9, 24, 31]),
    "risk": dict(drought=70, flood=40, food_security=65),
    "yield": dict(crop="maize", rainfall_mm=60, soil_moisture=55),
    "crop": dict(crop="maize", county="Nakuru", moisture=42),
    "disease": dict(crop="maize", humidity=72, lesions=3),
    "pest": dict(crop="maize", trap_count=5, canopy_damage=12),
    "credit": dict(repayment=78, climate_risk=35, tenure_years=4),
    "fraud": dict(amount=125000, velocity=4, new_device=True),
    "insurance": dict(hazard_score=62, coverage=150000, hectares=3.5),
    "carbon": dict(species="Acacia", age_years=6, canopy=0.7),
    "tree-health": dict(ndvi=0.55, moisture=48),
    "forest": dict(area_ha=120, canopy=0.66, disturbance=8),
    "demand": dict(commodity="maize", price_index=92, season="long-rains"),
    "price": dict(history=[100, 110, 121]),
    "buyer-match": dict(commodity="maize", county="Nakuru", tonnes=12),
}

LABELS = {"info", "watch", "warning", "emergency"}


def main() -> int:
    failures: list[str] = []
    passed = 0

    for name in registry.CATALOG:
        sample = SAMPLES[name]
        try:
            prediction = registry.load(name).score(**sample)
            assert isinstance(prediction.score, (int, float)), "score must be numeric"
            assert prediction.label in LABELS, f"unexpected label {prediction.label}"
            assert isinstance(prediction.drivers, list), "drivers must be a list"
            print(f"  ok  model {name:14s} score={prediction.score} label={prediction.label}")
            passed += 1
        except Exception as error:  # noqa: BLE001
            failures.append(f"model {name}: {error}")
            print(f"  FAIL model {name}: {error}")

    for persona in PERSONAS:
        try:
            agent = load_agent(ROOT, persona)
            result = agent.advise("Should we allocate water this week?", {"county": "Nakuru"})
            assert result["persona"] == persona
            assert result["steps"], "agent must return reasoning steps"
            print(f"  ok  agent {persona:12s} persona={result['persona']}")
            passed += 1
        except Exception as error:  # noqa: BLE001
            failures.append(f"agent {persona}: {error}")
            print(f"  FAIL agent {persona}: {error}")

    total = len(registry.CATALOG) + len(PERSONAS)
    print(f"\n=== RESULTS: {passed}/{total} passed, {len(failures)} failed ===")
    for failure in failures:
        print(f"  - {failure}")
    return 0 if not failures else 1


if __name__ == "__main__":
    raise SystemExit(main())
