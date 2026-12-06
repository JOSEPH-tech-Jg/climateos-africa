"""Flood exposure index. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class FloodPredictor:
    name = "FloodPredictor"

    def score(self, rainfall_mm: float, river_stage_m: float, soil_moisture: float) -> Prediction:
        rain = min(1.0, rainfall_mm / 80)
        stage = min(1.0, river_stage_m / 6)
        saturation = min(1.0, soil_moisture / 100)
        score = 100 * (0.45 * rain + 0.4 * stage + 0.15 * saturation)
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
