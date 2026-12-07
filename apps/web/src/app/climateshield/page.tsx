"use client";

import Link from "next/link";
import { useState } from "react";
import { Home, MapPin, Leaf, AlertCircle, Users, Wallet, Clock, Plus, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateShieldPage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateShield · Farm",
    headline: "Register farms, map fields and keep advisory records.",
    explanation: "Crop advice is rules-based decision support, not a validated agronomist recommendation. The farmer decides.",
    cards: [
      {
        eyebrow: "ClimateShield",
        title: "Register farm",
        body: "Register a farm and record its boundary. Geometry stays JSON until PostGIS is installed.",
        action: { label: "Register", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateShield",
        title: "Map field",
        body: "Record field boundaries from coordinates you supply. No satellite boundary detection.",
        action: { label: "Map", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "plot", label: "Farm plot", x: 40, y: 55 },
      { id: "field", label: "Mapped field", x: 70, y: 48, color: "#FFD58A" },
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
      moduleKey="climateshield"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Farm Records", value: "0", trend: "", unit: "tenant records below", icon: Home },
            { name: "Mapped Fields", value: "0", trend: "", unit: "tenant records below", icon: MapPin },
            { name: "Farm Health Score", value: "—", trend: "", unit: "not validated", icon: Leaf },
            { name: "Advisory Records", value: "0", trend: "", unit: "tenant records below", icon: AlertCircle },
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
                <CardTitle>Registered Farms</CardTitle>
                <p className="text-xs text-white/60">124 active farms under management</p>
              </CardHeader>
              <CardContent>
                <div className="overflow-y-auto h-[360px]">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Farm Name</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Location</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Size</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Crop</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Health</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: "Nairobi Smallholders Co-op", location: "Kiambu, KE", size: "12.4 ha", crop: "Maize", health: "7.4", status: "Active" },
                        { name: "Lake Basin Farmers Group", location: "Kisumu, KE", size: "8.7 ha", crop: "Rice", health: "6.8", status: "Active" },
                        { name: "Rift Valley Growers", location: "Nakuru, KE", size: "15.2 ha", crop: "Wheat", health: "8.1", status: "Active" },
                        { name: "Mount Kenya Reforestation", location: "Nanyuki, KE", size: "120 ha", crop: "Trees", health: "9.2", status: "Active" },
                      ].map((farm) => (
                        <tr key={farm.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{farm.name}</td>
                          <td className="py-3 text-sm text-white/60">{farm.location}</td>
                          <td className="py-3 text-sm text-white/60">{farm.size}</td>
                          <td className="py-3 text-sm text-white/60">{farm.crop}</td>
                          <td className="py-3 text-sm">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{farm.health}/10</span>
                          </td>
                          <td className="py-3 text-sm">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{farm.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-3">
                {[
                  { icon: Home, title: "Register Farm", desc: "Register a new farm with boundary mapping" },
                  { icon: MapPin, title: "Map Field", desc: "Create field boundaries with GPS coordinates" },
                  { icon: Leaf, title: "Crop Advice", desc: "Get AI-powered crop recommendations" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-md bg-white/5 flex items-center justify-center text-white">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white">{item.title}</h4>
                      <p className="text-xs text-white/60">{item.desc}</p>
                    </div>
                    <span className="text-xs text-white/60">→</span>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Recent Advisories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: "Planting", title: "Planting window open", detail: "Western region · verified forecast", time: "1 day ago", severity: "success" },
                    { type: "Irrigation", title: "Irrigation recommended", detail: "Soil moisture below threshold", time: "2 days ago", severity: "info" },
                    { type: "Pest", title: "Fall armyworm watch", detail: "Maize fields in Rift Valley", time: "3 days ago", severity: "warning" },
                  ].map((adv, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${adv.severity === "success" ? "bg-green-500/20 text-green-500" : adv.severity === "warning" ? "bg-amber-500/20 text-amber-500" : "bg-blue-500/20 text-blue-500"}`}>
                        <span className="w-4 h-4">{adv.type === "Planting" ? "🌱" : adv.type === "Irrigation" ? "💧" : "⚠️"}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold text-white">{adv.title}</span>
                          <span className="text-[10px] uppercase font-bold">{adv.type}</span>
                        </div>
                        <p className="text-xs text-white/60">{adv.detail}</p>
                        <span className="text-[10px] text-white/60">{adv.time}</span>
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
