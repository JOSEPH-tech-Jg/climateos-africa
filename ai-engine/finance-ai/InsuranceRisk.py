"""Insurance risk. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class InsuranceRisk:
    name = "InsuranceRisk"

    def score(self, hazard_score: float, coverage: float, hectares: float) -> Prediction:
        score = min(100.0, hazard_score * 0.7 + min(30, hectares * 2))
        drivers = [f"coverage {coverage:.0f}"]

        bounded = float(score)
        if bounded >= 80:
            label = "emergency"
        elif bounded >= 65:
            label = "warning"
        elif bounded >= 45:
            label = "watch"
        else:
            label = "info"
        return Prediction(self.name, round(bounded, 4), label, drivers)
