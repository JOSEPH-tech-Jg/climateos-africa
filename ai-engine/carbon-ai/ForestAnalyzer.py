"""Forest condition. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class ForestAnalyzer:
    name = "ForestAnalyzer"

    def score(self, area_ha: float, canopy: float, disturbance: float) -> Prediction:
        score = max(0.0, min(100.0, canopy * 100 - disturbance))
        drivers = [f"{area_ha:.0f} ha"]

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
