"use client";

import Link from "next/link";
import { useState } from "react";
import { ShieldAlert, Building, BarChart, MapPin, Users, FileText, Plus, Shield, Globe, Activity, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateGovPage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateGov · National",
    headline: "Drought emergency in Turkana County.",
    explanation: "Severe drought conditions — emergency response activated. Resource allocations dispatched.",
    cards: [
      {
        eyebrow: "ClimateGov",
        title: "Emergency response activated",
        body: "Turkana County — drought watch level elevated. Resources dispatched.",
        action: { label: "View response", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateGov",
        title: "Resource allocations — 24 this week",
        body: "Food, water, and medical supplies distributed to 3 counties.",
        action: { label: "View allocations", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "turkana", label: "Turkana — Drought emergency", x: 25, y: 35, color: "#FFD58A" },
      { id: "tana", label: "Tana River Basin — Flood watch", x: 60, y: 55 },
    ],
  };

  const alerts = [
    { type: "Drought", region: "Turkana County", severity: "emergency", description: "Severe drought conditions - emergency response activated", time: "2 hours ago" },
    { type: "Flood", region: "Tana River Basin", severity: "warning", description: "River levels rising - monitor low-lying areas", time: "5 hours ago" },
    { type: "Wildfire", region: "Mount Kenya Forest", severity: "watch", description: "Wildfire risk elevated - monitoring active", time: "yesterday" },
  ];

  const allocations = [
    { region: "Turkana County", resource: "Emergency Food", amount: "500 tons", status: "Dispatched", date: "2026-10-25" },
    { region: "Tana River Basin", resource: "Flood Relief", amount: "300 kits", status: "In Transit", date: "2026-10-26" },
    { region: "Mount Kenya", resource: "Firefighting Equipment", amount: "12 units", status: "Planned", date: "2026-10-28" },
  ];

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climategov"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "National Alerts", value: "12", trend: "+3", unit: "this week", icon: ShieldAlert },
            { name: "Active Disasters", value: "3", trend: "-1", unit: "active", icon: ShieldAlert },
            { name: "Resource Allocations", value: "24", trend: "+5", unit: "this week", icon: Building },
            { name: "Counties Covered", value: "47", trend: "+2", unit: "counties", icon: MapPin },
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
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Emergency Alerts</CardTitle>
                <CardDescription>{alerts.length} active national alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${alert.severity === "emergency" ? "bg-red-500/20 text-red-500" : alert.severity === "warning" ? "bg-amber-500/20 text-amber-500" : "bg-blue-500/20 text-blue-500"}`}>
                        <span className="w-4 h-4">{alert.type === "Drought" ? "🌵" : alert.type === "Flood" ? "🌊" : "🔥"}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold text-white">{alert.type}</span>
                          <span className={`text-xs font-bold ${alert.severity === "emergency" ? "text-red-400" : alert.severity === "warning" ? "text-amber-400" : "text-white"}`}>{alert.severity}</span>
                        </div>
                        <p className="text-xs text-white/60">{alert.region}</p>
                        <p className="text-[10px] text-white/60">{alert.description}</p>
                        <span className="text-[10px] text-white/60">{alert.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Resource Allocations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {allocations.map((alloc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-white">{alloc.region}</span>
                        <p className="text-xs text-white/60">{alloc.resource}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-white">{alloc.amount}</span>
                        <Badge variant="secondary" className="text-[10px] px-2 py-1">{alloc.status}</Badge>
                        <span className="text-[10px] text-white/60">{alloc.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>National Risk Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { region: "Turkana County", risk: "Drought", level: "High", color: "bg-red-500" },
                    { region: "Tana River Basin", risk: "Flood", level: "Medium", color: "bg-amber-500" },
                    { region: "Mount Kenya", risk: "Wildfire", level: "Medium", color: "bg-amber-500" },
                  ].map((item) => (
                    <div key={item.region} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                        <span className="text-sm font-medium text-white">{item.region}</span>
                      </div>
                      <div className="text-right">
                        <Badge variant={item.level === "High" ? "error" : item.level === "Medium" ? "warning" : "success"} className="text-[10px] px-2 py-1">{item.level}</Badge>
                        <span className="text-[10px] text-white/60">{item.risk}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ScenePageLayout>
  );
}
