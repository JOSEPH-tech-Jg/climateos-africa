"""Advise a county or national desk on allocation and response."""

from __future__ import annotations


class GovernmentAgent:
    persona = "government"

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
            "answer": "Advise a county or national desk on allocation and response. " + question,
        }
