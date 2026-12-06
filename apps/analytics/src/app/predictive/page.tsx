"use client";

import { useState } from "react";
import { AnalyticsGate } from "@/components/AnalyticsGate";
import { api, errorMessage } from "@/lib/api";

type Prediction = {
  model: string;
  version: string;
  prediction: { label: string; confidence: number };
  drivers: string[];
  generated_at: string;
  source: string;
};

const MODELS = [
  "crop-recommendation",
  "yield-forecast",
  "drought-prediction",
  "flood-prediction",
  "agricultural-credit-scoring",
];

export default function PredictivePage() {
  const [model, setModel] = useState(MODELS[0]);
  const [county, setCounty] = useState("Nakuru");
  const [crop, setCrop] = useState("maize");
  const [result, setResult] = useState<Prediction | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const payload = await api.post<Prediction>(`/climateai/predict/${model}`, {
        county,
        crop,
        question: `Run ${model} for ${crop} in ${county}.`,
      });
      setResult(payload);
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AnalyticsGate>
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-bold">Predictive analytics</h1>
          <p className="text-sm text-white/60">
            Run a model through the platform API. The API uses the AI Engine when configured and
            falls back to rules-based inference otherwise.
          </p>
        </header>
        <form className="card grid gap-3 sm:grid-cols-4" onSubmit={run}>
          <label className="text-xs font-semibold text-white/70">
            Model
            <select className="input mt-1" value={model} onChange={(event) => setModel(event.target.value)}>
              {MODELS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-white/70">
            County
            <input className="input mt-1" value={county} onChange={(event) => setCounty(event.target.value)} />
          </label>
          <label className="text-xs font-semibold text-white/70">
            Crop
            <input className="input mt-1" value={crop} onChange={(event) => setCrop(event.target.value)} />
          </label>
          <div className="flex items-end">
            <button type="submit" className="btn w-full" disabled={busy}>
              {busy ? "Running…" : "Run model"}
            </button>
          </div>
        </form>
        {error && <p className="card text-sm text-amber-100">{error}</p>}
        {result && (
          <section className="card space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold">{result.model}</h2>
              <span className="pill">{result.source}</span>
            </div>
            <p className="text-sm text-white/80">{result.prediction.label}</p>
            <p className="text-sm text-white/50">
              Confidence {(result.prediction.confidence * 100).toFixed(0)}% · v{result.version}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {result.drivers.map((driver) => (
                <span key={driver} className="pill">
                  {driver}
                </span>
              ))}
            </div>
            <p className="text-xs text-white/40">
              Generated {new Date(result.generated_at).toLocaleString()}
            </p>
          </section>
        )}
      </div>
    </AnalyticsGate>
  );
}
