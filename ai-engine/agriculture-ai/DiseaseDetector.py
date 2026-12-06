"""Disease pressure. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class DiseaseDetector:
    name = "DiseaseDetector"

    def score(self, crop: str, humidity: float, lesions: int) -> Prediction:
        score = min(100.0, humidity * 0.4 + lesions * 12)
        drivers = [crop, f"{lesions} lesion sites"]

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
