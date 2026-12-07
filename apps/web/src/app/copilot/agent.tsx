"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { api, errorMessage } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

const PERSONAS = [
  {
    id: "climate",
    label: "Climate advisor",
    question: "What climate risk should this county prepare for next month?",
    context: "rainfall, drought, flood, food security",
  },
  {
    id: "farmer",
    label: "Farmer assistant",
    question: "What should I do on my maize plot this week?",
    context: "fields, planting, pests, alerts",
  },
  {
    id: "government",
    label: "Government advisor",
    question: "Where should the county allocate water and relief this week?",
    context: "allocation, response, county rankings",
  },
  {
    id: "finance",
    label: "Finance advisor",
    question: "Is this farm ready for a climate loan or insurance product?",
    context: "credit, insurance, wallet",
  },
  {
    id: "planner",
    label: "Planner agent",
    question: "Break this request into the domain checks I should run.",
    context: "multi-domain plan",
  },
] as const;

type Persona = (typeof PERSONAS)[number]["id"];

const STEPS: Record<Persona, string[]> = {
  climate: ["Read the latest county forecast", "Compare drought and flood exposure", "Escalate if the risk crosses the warning band"],
  farmer: ["Check soil moisture and the planting window", "Check open alerts for the farm", "Return one action the farmer can take today"],
  government: ["Rank counties by resilience score", "Check open emergency plans", "Recommend an allocation with the evidence that would change it"],
  finance: ["Read repayment history and climate risk", "Check active policies and claims", "Return a credit band and the missing evidence"],
  planner: ["Identify the domains in the request", "Read each domain system of record", "Return a sequenced plan with owners"],
};

export function CopilotAgent({ county = "Nakuru", crop = "Maize" }: { county?: string; crop?: string }) {
  const { lang } = useI18n();
  const [persona, setPersona] = useState<Persona>("climate");
  const [question, setQuestion] = useState<string>(PERSONAS[0].question);
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setAnswer("");
    try {
      const result = await api.post<{ answer: string }>("/integrations/ai/advise", {
        question: `[${persona} agent] ${question}`,
        county,
        crop,
        lang,
      });
      setAnswer(result.answer);
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Domain agents</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-3 flex flex-wrap gap-2">
          {PERSONAS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`pill-btn ${persona === item.id ? "primary" : ""}`}
              onClick={() => {
                setPersona(item.id);
                setQuestion(item.question);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <form onSubmit={run} className="space-y-3">
          <label className="block text-xs font-semibold text-white/70">
            Question
            <input
              className="mt-1 min-h-[44px] w-full rounded-xl border border-white/20 bg-[#0E081C] px-3 text-sm text-white"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
            />
          </label>
          <button type="submit" className="pill-btn primary" disabled={busy}>
            {busy ? "Running agent…" : "Run agent"}
          </button>
        </form>
        <ol className="mt-4 space-y-2 text-sm text-white/70">
          {STEPS[persona].map((step, index) => (
            <li key={step} className="flex gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        {error && (
          <p className="mt-3 rounded-lg border border-amber-400/40 bg-amber-400/10 p-2 text-sm text-amber-100" role="alert">
            {error}
          </p>
        )}
        {answer && (
          <div className="mt-3 rounded-xl border border-[#E9C46A]/30 bg-[#E9C46A]/10 p-3 text-sm text-white/85">
            <p className="text-[10px] uppercase tracking-wider text-white/50">Agent answer</p>
            <p className="mt-1">{answer}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
