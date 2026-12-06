"""Next price. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class PriceForecaster:
    name = "PriceForecaster"

    def score(self, history: list[float]) -> Prediction:
        last = history[-1] if history else 0
        slope = (history[-1] - history[0]) / max(len(history) - 1, 1) if len(history) > 1 else 0
        score = round(last + slope, 2)
        drivers = [f"slope {slope:.2f}"]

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
