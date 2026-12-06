"""Pest pressure. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class PestDetector:
    name = "PestDetector"

    def score(self, crop: str, trap_count: int, canopy_damage: float) -> Prediction:
        score = min(100.0, trap_count * 8 + canopy_damage)
        drivers = [crop, f"{trap_count} trap catches"]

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
