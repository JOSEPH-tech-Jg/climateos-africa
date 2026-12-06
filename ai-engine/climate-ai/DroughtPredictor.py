"""Seasonal drought index. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class DroughtPredictor:
    name = "DroughtPredictor"

    def score(self, rainfall_mm: float, soil_moisture: float, temperature_c: float, ndvi: float = 0.4) -> Prediction:
        deficit = max(0.0, (80 - rainfall_mm) / 80)
        dryness = max(0.0, (45 - soil_moisture) / 45)
        heat = max(0.0, (temperature_c - 28) / 12)
        canopy = max(0.0, (0.45 - ndvi) / 0.45)
        score = 100 * (0.4 * deficit + 0.3 * dryness + 0.15 * heat + 0.15 * canopy)
        drivers = []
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
