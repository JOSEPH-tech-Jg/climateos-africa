"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { api, errorMessage } from "@/lib/api";

function droughtIndex(rainfall: number, moisture: number, temperature: number, ndvi: number) {
  const deficit = Math.max(0, (80 - rainfall) / 80);
  const dryness = Math.max(0, (45 - moisture) / 45);
  const heat = Math.max(0, (temperature - 28) / 12);
  const canopy = Math.max(0, (0.45 - ndvi) / 0.45);
  return Math.round(100 * (0.4 * deficit + 0.3 * dryness + 0.15 * heat + 0.15 * canopy));
}

function floodIndex(rainfall: number, riverStage: number, moisture: number) {
  const rain = Math.min(1, rainfall / 80);
  const stage = Math.min(1, riverStage / 6);
  const saturation = Math.min(1, moisture / 100);
  return Math.round(100 * (0.45 * rain + 0.4 * stage + 0.15 * saturation));
}

export function CopilotSimulator({ county = "Nakuru" }: { county?: string }) {
  const [rainfall, setRainfall] = useState(35);
  const [moisture, setMoisture] = useState(30);
  const [temperature, setTemperature] = useState(31);
  const [ndvi, setNdvi] = useState(0.32);
  const [riverStage, setRiverStage] = useState(2.4);
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const drought = useMemo(
    () => droughtIndex(rainfall, moisture, temperature, ndvi),
    [rainfall, moisture, temperature, ndvi],
  );
  const flood = useMemo(() => floodIndex(rainfall, riverStage, moisture), [rainfall, riverStage, moisture]);
  const composite = Math.max(drought, flood);

  const run = async () => {
    setBusy(true);
    setError("");
    setAnswer("");
    try {
      const result = await api.post<{ prediction: { label: string; confidence: number } }>(
        "/climateai/predict/drought-prediction",
        {
          county,
          question: `Drought index is ${drought}/100 with ${rainfall} mm rainfall, ${moisture}% soil moisture, ${temperature}°C and NDVI ${ndvi}.`,
        },
      );
      setAnswer(`${result.prediction.label} (confidence ${(result.prediction.confidence * 100).toFixed(0)}%)`);
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Scenario simulator</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-sm text-white/60">
          Move the inputs to mirror the AI Engine drought and flood models. Nothing is written to
          the tenant database.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Slider label="Rainfall" value={rainfall} min={0} max={120} suffix="mm" onChange={setRainfall} />
          <Slider label="Soil moisture" value={moisture} min={0} max={100} suffix="%" onChange={setMoisture} />
          <Slider label="Temperature" value={temperature} min={10} max={45} suffix="°C" onChange={setTemperature} />
          <Slider label="NDVI" value={ndvi} min={0} max={1} step={0.01} onChange={setNdvi} />
          <Slider label="River stage" value={riverStage} min={0} max={8} step={0.1} suffix="m" onChange={setRiverStage} />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <Score label="Drought" value={drought} />
          <Score label="Flood" value={flood} />
          <Score label="Composite" value={composite} />
        </div>
        <button type="button" className="pill-btn primary mt-4" onClick={() => void run()} disabled={busy}>
          {busy ? "Running model…" : "Ask the model"}
        </button>
        {error && (
          <p className="mt-3 rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="alert">
            {error}
          </p>
        )}
        {answer && (
          <p className="mt-3 rounded-xl border border-[#E9C46A]/30 bg-[#E9C46A]/10 p-3 text-sm text-white/85">
            Model output: {answer}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block text-xs font-semibold text-white/70">
      <span className="flex items-center justify-between">
        {label}
        <span className="text-white/50">
          {typeof value === "number" && !Number.isInteger(value) ? value.toFixed(2) : value}
          {suffix}
        </span>
      </span>
      <input
        type="range"
        className="mt-2 w-full accent-[#E9C46A]"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function Score({ label, value }: { label: string; value: number }) {
  const tone = value >= 80 ? "text-red-300" : value >= 65 ? "text-amber-300" : value >= 45 ? "text-yellow-200" : "text-emerald-300";
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
      <p className="text-[10px] uppercase tracking-wider text-white/50">{label}</p>
      <p className={`text-2xl font-bold ${tone}`}>{value}</p>
    </div>
  );
}
