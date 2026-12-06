"""Demand index. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class DemandForecaster:
    name = "DemandForecaster"

    def score(self, commodity: str, price_index: float, season: str) -> Prediction:
        score = max(0.0, min(100.0, 110 - price_index))
        drivers = [commodity, season]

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
