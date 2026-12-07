"""Load reference models from domain folders."""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent

CATALOG = {
    "drought": ("climate-ai", "DroughtPredictor"),
    "flood": ("climate-ai", "FloodPredictor"),
    "rainfall": ("climate-ai", "RainfallPredictor"),
    "risk": ("climate-ai", "RiskPredictor"),
    "yield": ("agriculture-ai", "YieldPredictor"),
    "crop": ("agriculture-ai", "CropAdvisor"),
    "disease": ("agriculture-ai", "DiseaseDetector"),
    "pest": ("agriculture-ai", "PestDetector"),
    "credit": ("finance-ai", "CreditScoreModel"),
    "fraud": ("finance-ai", "FraudDetection"),
    "insurance": ("finance-ai", "InsuranceRisk"),
    "carbon": ("carbon-ai", "CarbonEstimator"),
    "tree-health": ("carbon-ai", "TreeHealthAnalyzer"),
    "forest": ("carbon-ai", "ForestAnalyzer"),
    "demand": ("market-ai", "DemandForecaster"),
    "price": ("market-ai", "PriceForecaster"),
    "buyer-match": ("market-ai", "BuyerMatcher"),
}


def load(name: str):
    domain, class_name = CATALOG[name]
    file = ROOT / domain / f"{class_name}.py"
    spec = importlib.util.spec_from_file_location(class_name, file)
    if spec is None or spec.loader is None:
        raise ImportError(file)
    module = importlib.util.module_from_spec(spec)
    sys.modules[class_name] = module
    spec.loader.exec_module(module)
    return getattr(module, class_name)()
