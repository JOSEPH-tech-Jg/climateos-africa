"""Tree health. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class TreeHealthAnalyzer:
    name = "TreeHealthAnalyzer"

    def score(self, ndvi: float, moisture: float) -> Prediction:
        score = max(0.0, min(100.0, ndvi * 80 + moisture * 0.2))
        drivers = [f"ndvi {ndvi:.2f}"]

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
