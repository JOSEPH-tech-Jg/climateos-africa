"""Credit score. Reference implementation with a stable score() contract."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass
class Prediction:
    model: str
    score: float
    label: str
    drivers: list[str]


class CreditScoreModel:
    name = "CreditScoreModel"

    def score(self, repayment: float, climate_risk: float, tenure_years: float) -> Prediction:
        score = max(300.0, min(850.0, 500 + repayment * 2.2 - climate_risk * 1.4 + tenure_years * 8))
        drivers = [f"repayment {repayment:.0f}", f"climate risk {climate_risk:.0f}"]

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
