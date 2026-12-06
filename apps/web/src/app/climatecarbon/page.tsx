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
    headline: "1.2 tCO₂ verified from your grass strip.",
    explanation: "Payment of KES 18,000 will be sent to your M-Pesa next week.",
    cards: [
      {
        eyebrow: "ClimateCarbon",
        title: "Carbon credits earned",
        body: "1,240 credits registered. Ready for marketplace sale.",
        action: { label: "Sell credits", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateCarbon",
        title: "Restoration project",
        body: "Mount Kenya reforestation — 3.2 ktCO₂ measured this quarter.",
        action: { label: "View project", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "carbon", label: "Carbon plot — verified", x: 60, y: 50, color: "#FFD58A" },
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
            { name: "Registered Projects", value: "12", trend: "3", unit: "this quarter", icon: Leaf },
            { name: "Land Restored", value: "840 ha", trend: "+15%", unit: "verified", icon: TreePine },
            { name: "Carbon Sequestered", value: "12.4 ktCO₂", trend: "+8%", unit: "measured", icon: Droplet },
            { name: "Carbon Earnings", value: "KES 3.2M", trend: "+18%", unit: "paid out", icon: Palette },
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
                    { project: "Mount Kenya Reforestation", measured: "2026 Q2", amount: "3.2 ktCO₂", method: "Satellite + field", verified: "Yes" },
                    { project: "Tana River Buffer", measured: "2026 Q2", amount: "2.1 ktCO₂", method: "Satellite + field", verified: "Yes" },
                    { project: "Kakamega Agroforestry", measured: "2026 Q2", amount: "7.1 ktCO₂", method: "Satellite + field", verified: "Pending" },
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
                    <span className="text-sm font-medium text-white">KES 3.2M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/60">Restoration earnings</span>
                    <span className="text-sm font-medium text-white">KES 1.8M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/60">Biodiversity credits</span>
                    <span className="text-sm font-medium text-white">KES 420K</span>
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
