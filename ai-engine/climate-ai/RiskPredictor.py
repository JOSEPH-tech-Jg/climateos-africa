"""Composite climate risk. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class RiskPredictor:
    name = "RiskPredictor"

    def score(self, drought: float, flood: float, food_security: float) -> Prediction:
        score = max(drought, flood, food_security)
        drivers = [f"drought {drought:.0f}", f"flood {flood:.0f}", f"food security {food_security:.0f}"]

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
