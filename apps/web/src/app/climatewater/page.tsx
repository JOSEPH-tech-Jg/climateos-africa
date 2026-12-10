"use client";

import Link from "next/link";
import { useState } from "react";
import { Droplet, Droplets, Wind, Thermometer, Waves, Plus, MapPin, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateWaterPage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateWater · Monitoring",
    headline: "Record water points, levels and irrigation plans.",
    explanation: "Levels and schedules are operator-entered. No river gauge, borehole sensor or dam telemetry feed is connected.",
    cards: [
      {
        eyebrow: "ClimateWater",
        title: "Water point records",
        body: "Record a level and the time it was observed. There is no live sensor reading.",
        action: { label: "View details", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateWater",
        title: "Irrigation schedules",
        body: "Keep a plan for the farm. ClimateOS does not control irrigation hardware.",
        action: { label: "View schedule", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "borehole", label: "Sample borehole", x: 75, y: 50, color: "#FFD58A" },
      { id: "river", label: "Sample river station", x: 40, y: 55 },
    ],
  };

  const stations = [
    { name: "Sample river station", type: "River", location: "Embu, KE", level: "Manual", status: "Example" },
    { name: "Sample dam", type: "Dam", location: "Embu, KE", level: "Manual", status: "Example" },
    { name: "Sample borehole", type: "Borehole", location: "Kiambu, KE", level: "Manual", status: "Example" },
    { name: "Sample reservoir", type: "Reservoir", location: "Kiambu, KE", level: "Manual", status: "Example" },
  ];

  const qualityAlerts = [
    { type: "pH Level", location: "Sample site", value: "Manual", status: "Example", time: "—" },
    { type: "Turbidity", location: "Sample site", value: "Manual", status: "Example", time: "—" },
    { name: "Sample borehole", type: "Water Level", location: "Kiambu, KE", value: "Manual", status: "Example", time: "—" },
  ];

  const irrigation = [
    { farm: "Sample cooperative", crop: "Maize", schedule: "Sample", duration: "—", status: "Example" },
    { farm: "Sample cooperative", crop: "Rice", schedule: "Sample", duration: "—", status: "Example" },
    { farm: "Sample cooperative", crop: "Wheat", schedule: "Sample", duration: "—", status: "Example" },
  ];

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climatewater"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "River Stations", value: "0", trend: "", unit: "no gauge feed", icon: Droplets },
            { name: "Dam Records", value: "0", trend: "", unit: "operator-entered", icon: Droplet },
            { name: "Boreholes", value: "0", trend: "", unit: "no sensor feed", icon: Droplet },
            { name: "Reservoirs", value: "0", trend: "", unit: "operator-entered", icon: Waves },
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
                <CardTitle>Water Monitoring Stations</CardTitle>
                <CardDescription>{stations.length} monitoring stations across Kenya</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Station</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Type</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Location</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Level</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stations.map((s) => (
                        <tr key={s.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{s.name}</td>
                          <td className="py-3 text-sm text-white/60">{s.type}</td>
                          <td className="py-3 text-sm text-white/60">{s.location}</td>
                          <td className="py-3 text-sm text-white/60">{s.level}</td>
                          <td className="py-3 text-sm">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${s.status === "Normal" ? "bg-white/10 text-white" : s.status === "Low" ? "bg-amber-500/20 text-amber-500" : "bg-blue-500/20 text-blue-500"}`}>
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Water Quality Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {qualityAlerts.map((alert, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${alert.status === "Low" || alert.status === "Watch" ? "bg-amber-500/20 text-amber-500" : "bg-blue-500/20 text-blue-500"}`}>
                        <span className="w-4 h-4">{alert.type === "pH Level" ? "🧪" : alert.type === "Turbidity" ? "💧" : alert.type === "Water Level" ? "📉" : "⚠️"}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold text-white">{alert.name || alert.type}</span>
                          <span className="text-xs font-medium text-white">{alert.status}</span>
                        </div>
                        <p className="text-xs text-white/60">{alert.location}</p>
                        <span className="text-[10px] text-white/60">{alert.value}</span>
                      </div>
                      <span className="text-[10px] text-white/60">{alert.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Irrigation Schedules</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {irrigation.map((irr, idx) => (
                    <div key={`${irr.farm}-${irr.crop}-${idx}`} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-white">{irr.farm}</span>
                        <p className="text-xs text-white/60">{irr.crop} · {irr.schedule}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-white/60">{irr.duration}</span>
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{irr.status}</span>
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
