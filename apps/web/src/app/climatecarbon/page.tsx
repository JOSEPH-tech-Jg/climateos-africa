"use client";

import Link from "next/link";
import { useState } from "react";
import { Leaf, Droplet, Palette, Plus, TreePine, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateCarbonPage() {
  const [moment, setMoment] = useState<Moment>("harvest");

  const content = {
    eyebrow: "ClimateCarbon · Credits",
    headline: "Record restoration; measure before you claim.",
    explanation: "A measurement is evidence, not a credit. Credits stay non-tradable until a verifier records a registry name and ID.",
    cards: [
      {
        eyebrow: "ClimateCarbon",
        title: "Carbon credit lifecycle",
        body: "verified_mrv → registered → retired. Buyers only see registered, issued or retired credits.",
        action: { label: "See credits", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateCarbon",
        title: "Registry entry is manual",
        body: "ClimateOS records the registry name and ID a verifier supplies. It does not query a registry API.",
        action: { label: "View project", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "carbon", label: "Carbon plot — records", x: 60, y: 50, color: "#FFD58A" },
      { id: "tree", label: "Tree registration zone", x: 80, y: 55 },
    ],
  };

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climatecarbon"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Projects Recorded", value: "0", trend: "", unit: "tenant records below", icon: Leaf },
            { name: "Land Restored", value: "—", trend: "", unit: "no measured total", icon: TreePine },
            { name: "Carbon Sequestered", value: "—", trend: "", unit: "no validated total", icon: Droplet },
            { name: "Registry Credits", value: "Manual", trend: "", unit: "verifier-entered IDs", icon: Palette },
          ].map((card) => (
            <Card key={card.name} className="p-4">
              <CardHeader className="p-0 pb-2 flex items-center justify-between">
                <CardTitle className="text-xs font-medium">{card.name}</CardTitle>
                <card.icon className="w-4 h-4 text-white/60" />
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-2xl font-bold text-white">{card.value}</span>
                  <span className="text-xs text-white/60">{card.trend}</span>
                </div>
                <span className="text-xs text-white/60">{card.unit}</span>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-0 h-[500px]">
              <CardHeader>
                <CardTitle>Restoration Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[380px]">
                  <div className="map-visual bg-white/5 rounded-lg border border-white/10 h-full flex items-center justify-center text-white/60 text-sm">
                    Map visualization would render here
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Carbon Measurements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { project: "Mount Kenya Reforestation", measured: "Field record", amount: "Not validated", method: "No satellite feed", verified: "Internal" },
                    { project: "Tana River Buffer", measured: "Field record", amount: "Not validated", method: "No satellite feed", verified: "Internal" },
                    { project: "Kakamega Agroforestry", measured: "Field record", amount: "Not validated", method: "No satellite feed", verified: "Pending" },
                  ].map((m, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex-1">
                        <strong className="text-sm text-white">{m.project}</strong>
                        <p className="text-xs text-white/60">{m.measured} · {m.method}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-white">{m.amount}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${m.verified === "Yes" ? "bg-white/10 text-white" : "bg-amber-500/20 text-amber-500"}`}>
                          {m.verified}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Revenue Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/60">Carbon earnings</span>
                    <span className="text-sm font-medium text-white">No settlement</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/60">Restoration earnings</span>
                    <span className="text-sm font-medium text-white">No settlement</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/60">Biodiversity credits</span>
                    <span className="text-sm font-medium text-white">Not offered</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ScenePageLayout>
  );
}
