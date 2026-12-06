"""Agronomic recommendation. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class CropAdvisor:
    name = "CropAdvisor"

    def score(self, crop: str, county: str, moisture: float) -> Prediction:
        advice = "Hold planting" if moisture < 30 else "Plant within the current window"
        score = moisture
        drivers = [crop, county, advice]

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
