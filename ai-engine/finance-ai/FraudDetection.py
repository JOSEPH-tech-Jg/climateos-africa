"""Payment anomaly score. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class FraudDetection:
    name = "FraudDetection"

    def score(self, amount: float, velocity: int, new_device: bool) -> Prediction:
        score = min(100.0, (amount / 100000) * 25 + velocity * 10 + (20 if new_device else 0))
        drivers = [f"velocity {velocity}"]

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
