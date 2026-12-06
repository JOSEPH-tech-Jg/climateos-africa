"""Buyer match strength. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class BuyerMatcher:
    name = "BuyerMatcher"

    def score(self, commodity: str, county: str, tonnes: float) -> Prediction:
        score = min(100.0, 40 + tonnes)
        drivers = [commodity, county]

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
