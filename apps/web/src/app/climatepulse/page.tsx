"use client";

import Link from "next/link";
import { useState } from "react";
import { Cloud, Wind, AlertCircle, MapPin, ThermometerSun, Droplet, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

const weatherStats = [
  { label: "Temperature", value: "28°C", trend: "+2°C", unit: "°C", icon: ThermometerSun },
  { label: "Rainfall", value: "42mm", trend: "+15mm", unit: "mm", icon: Droplet },
  { label: "Wind Speed", value: "12 km/h", trend: "-3 km/h", unit: "km/h", icon: Wind },
  { label: "Soil Moisture", value: "68%", trend: "-5%", unit: "%", icon: Droplet },
];

const alerts = [
  { type: "Drought Watch", region: "Turkana County", severity: "watch", time: "2 hours ago" },
  { type: "Flood Warning", region: "Tana River Basin", severity: "warning", time: "5 hours ago" },
  { type: "Planting Window", region: "Western Kenya", severity: "info", time: "yesterday" },
];

export default function ClimatePulsePage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimatePulse · Sky",
    headline: "Rain is holding. Your plot is at watch level.",
    explanation: "No rain expected today. Check your irrigation schedule and watch for heat stress on maize.",
    cards: [
      {
        eyebrow: "ClimatePulse",
        title: "Drought watch — Turkana",
        body: "Rainfall is 40% below normal. Act now to protect your crop.",
        action: { label: "View details", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateShield",
        title: "Irrigation advised",
        body: "Soil moisture is low. Water your plot in the early morning.",
        action: { label: "Set schedule", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "plot", label: "Your plot — 4.2 ha", x: 40, y: 55 },
      { id: "water", label: "Nearest water point", x: 75, y: 62, color: "#FFD58A" },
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
      moduleKey="climatepulse"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {weatherStats.map((stat) => (
            <Card key={stat.label} className="p-4">
              <CardHeader className="p-0 pb-2 flex items-center justify-between">
                <CardTitle className="text-xs font-medium">{stat.label}</CardTitle>
                <stat.icon className="w-4 h-4 text-white/60" />
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                  <span className="text-xs text-white/60">{stat.trend}</span>
                </div>
                <span className="text-xs text-white/60">{stat.unit}</span>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Regional Risk Map</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/60">
                  <MapPin className="w-8 h-8 text-white" />
                  <span className="text-sm">Map data would render here</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Priority Advisories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div key={alert.type} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${alert.severity === "emergency" ? "bg-red-500/20 text-red-500" : alert.severity === "warning" ? "bg-amber-500/20 text-amber-500" : "bg-blue-500/20 text-blue-500"}`}>
                        <span className="w-4 h-4">{alert.severity === "watch" ? "⚠" : alert.severity === "warning" ? "⚠" : "✓"}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold text-white">{alert.type}</span>
                          <span className="text-[10px] uppercase font-bold">{alert.severity}</span>
                        </div>
                        <p className="text-xs text-white/60">{alert.region}</p>
                        <span className="text-[10px] text-white/60">{alert.severity} · {alert.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>30-Day Rainfall Forecast</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 w-full relative">
                  <div className="absolute inset-0 flex items-end justify-between gap-1 px-2 pb-2">
                    {[10, 15, 8, 22, 18, 25, 30, 28, 35, 40].map((val, i) => (
                      <div key={i} className="flex flex-col items-center justify-end h-full gap-1">
                        <div className={`w-4 bg-white rounded-t-md`} style={{ height: `${(val / 40) * 100}%` }}></div>
                        <span className="text-[10px] text-white/60">{val}mm</span>
                      </div>
                    ))}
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
