"""Advise on rainfall, drought, flood, and food-security risk."""

from __future__ import annotations


class ClimateAgent:
    persona = "climate"

    def advise(self, question: str, context: dict | None = None) -> dict:
        context = context or {}
        steps = [
            "Read the latest county risk and the caller's role.",
            "Check the domain system of record before recommending an action.",
            "Return a recommendation with the evidence that would change it.",
        ]
        return {
            "persona": self.persona,
            "question": question,
            "context": context,
            "steps": steps,
            "answer": "Advise on rainfall, drought, flood, and food-security risk. " + question,
        }
