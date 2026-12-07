"""Dekadal rainfall expectation. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class RainfallPredictor:
    name = "RainfallPredictor"

    def score(self, history_mm: list[float]) -> Prediction:
        if not history_mm:
            history_mm = [0]
        baseline = sum(history_mm) / len(history_mm)
        score = max(0.0, min(100.0, baseline))
        drivers = [f"{len(history_mm)} dekad mean"]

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
