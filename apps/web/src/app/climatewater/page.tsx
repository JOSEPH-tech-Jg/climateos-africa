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
    headline: "Borehole BH-042 is running low.",
    explanation: "Water level at 15m — below alert threshold. Restrict non-essential use.",
    cards: [
      {
        eyebrow: "ClimateWater",
        title: "Water level alert — BH-042",
        body: "15m depth — critical. Schedule borehole recharge.",
        action: { label: "View details", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateWater",
        title: "Irrigation schedule",
        body: "Daily 6:00 AM for maize — 2 hours duration.",
        action: { label: "View schedule", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "borehole", label: "Borehole BH-042 — Low", x: 75, y: 50, color: "#FFD58A" },
      { id: "river", label: "Tana River Station", x: 40, y: 55 },
    ],
  };

  const stations = [
    { name: "Tana River Station", type: "River", location: "Embu, KE", level: "2.45 m", status: "Normal" },
    { name: "Masinga Dam", type: "Dam", location: "Embu, KE", level: "85%", status: "Normal" },
    { name: "Borehole BH-042", type: "Borehole", location: "Kiambu, KE", level: "15 m", status: "Low" },
    { name: "Reservoir Alpha", type: "Reservoir", location: "Kiambu, KE", level: "90%", status: "Normal" },
  ];

  const qualityAlerts = [
    { type: "pH Level", location: "Tana River", value: "6.8", status: "Normal", time: "1 hour ago" },
    { type: "Turbidity", location: "Masinga Dam", value: "12 NTU", status: "Normal", time: "2 hours ago" },
    { name: "Borehole BH-042", type: "Water Level", location: "Kiambu, KE", value: "15 m", status: "Low", time: "3 days ago" },
  ];

  const irrigation = [
    { farm: "Nairobi Smallholders Co-op", crop: "Maize", schedule: "Daily 6:00 AM", duration: "2 hours", status: "Scheduled" },
    { farm: "Lake Basin Farmers Group", crop: "Rice", schedule: "Daily 5:30 AM", duration: "3 hours", status: "Scheduled" },
    { farm: "Rift Valley Growers", crop: "Wheat", schedule: "Every 2 days", duration: "4 hours", status: "Scheduled" },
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
            { name: "River Monitoring", value: "24", trend: "+2", unit: "stations", icon: Droplets },
            { name: "Dam Monitoring", value: "8", trend: "0", unit: "dams", icon: Droplet },
            { name: "Boreholes", value: "156", trend: "+12", unit: "monitored", icon: Droplet },
            { name: "Reservoirs", value: "12", trend: "+3", unit: "tracked", icon: Waves },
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
                    <div key={irr.farm} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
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
