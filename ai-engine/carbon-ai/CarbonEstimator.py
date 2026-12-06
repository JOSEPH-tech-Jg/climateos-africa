"""Tonnes CO2e. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class CarbonEstimator:
    name = "CarbonEstimator"

    def score(self, species: str, age_years: float, canopy: float) -> Prediction:
        factor = 0.04 if "acacia" in species.lower() else 0.055
        score = round(factor * age_years * max(canopy, 0.2), 4)
        drivers = [species]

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
