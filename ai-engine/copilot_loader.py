"""Load copilot persona agents from hyphenated filenames."""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

PERSONAS = {
    "planner": "planner-agent.py",
    "climate": "climate-agent.py",
    "farmer": "farmer-agent.py",
    "government": "government-agent.py",
    "finance": "finance-agent.py",
}


def load_agent(root: Path, persona: str):
    if persona not in PERSONAS:
        raise KeyError(persona)
    file = root / "copilot-ai" / PERSONAS[persona]
    module_name = f"climateos_copilot_{persona}"
    spec = importlib.util.spec_from_file_location(module_name, file)
    if spec is None or spec.loader is None:
        raise ImportError(file)
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    spec.loader.exec_module(module)
    class_name = "".join(part.capitalize() for part in persona.split("-")) + "Agent"
    return getattr(module, class_name)()
