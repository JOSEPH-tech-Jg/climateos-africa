"""Yield tonnes per hectare. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class YieldPredictor:
    name = "YieldPredictor"

    def score(self, crop: str, rainfall_mm: float, soil_moisture: float) -> Prediction:
        potential = {"maize": 4.5, "sorghum": 2.2, "wheat": 3.4, "coffee": 1.4}.get(crop.lower(), 2.0)
        water = min(1.0, (rainfall_mm / 90) * 0.6 + (soil_moisture / 100) * 0.4)
        score = round(potential * max(0.35, water), 2)
        drivers = [crop, f"water factor {water:.2f}"]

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
