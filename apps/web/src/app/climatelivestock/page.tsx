"use client";

import Link from "next/link";
import { useState } from "react";
import { PawPrint, House, Stethoscope, Plus, TrendingUp, AlertCircle, Droplet, Users, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

const animalTypes = ["Dairy Cow", "Beef Cattle", "Sheep", "Goat", "Poultry", "Pig"];

export default function ClimateLivestockPage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateLivestock · Herd",
    headline: "Record animals, health checks and grazing notes.",
    explanation: "Livestock records are tenant-entered. Health advice is decision support for a qualified person to review.",
    cards: [
      {
        eyebrow: "ClimateLivestock",
        title: "Health records",
        body: "Log vaccinations and checks. ClimateOS does not replace a veterinarian's diagnosis.",
        action: { label: "Open records", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateLivestock",
        title: "Grazing and pasture",
        body: "Track rotation notes from the operator. No satellite pasture feed is connected.",
        action: { label: "Rotate", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "herd", label: "Herd — north pasture", x: 70, y: 45, color: "#FFD58A" },
      { id: "water", label: "Water point", x: 85, y: 50 },
    ],
  };

  const animals = [
    { name: "Sample animal", breed: "—", type: "Dairy Cow", age: "—", health: "Example", owner: "Sample cooperative", tag: "—" },
    { name: "Sample animal", breed: "—", type: "Beef Cattle", age: "—", health: "Example", owner: "Sample cooperative", tag: "—" },
    { name: "Sample animal", breed: "—", type: "Sheep", age: "—", health: "Example", owner: "Sample cooperative", tag: "—" },
    { name: "Sample animal", breed: "—", type: "Goat", age: "—", health: "Example", owner: "Sample cooperative", tag: "—" },
  ];

  const advisories = [
    { type: "Health", title: "Sample record", detail: "No live veterinary advisory feed", time: "—", severity: "warning" },
    { type: "Grazing", title: "Sample record", detail: "Pasture notes are operator-entered", time: "—", severity: "info" },
    { type: "Health", title: "Sample record", detail: "No live diagnostic feed", time: "—", severity: "success" },
  ];

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climatelivestock"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Registered Animals", value: "0", trend: "", unit: "tenant records below", icon: Users },
            { name: "Managed Herds", value: "0", trend: "", unit: "tenant records below", icon: Users },
            { name: "Health Checks", value: "0", trend: "", unit: "tenant records below", icon: Stethoscope },
            { name: "Milk Production", value: "—", trend: "", unit: "not measured", icon: Droplet },
          ].map((stat) => (
            <Card key={stat.name} className="p-4">
              <CardHeader className="p-0 pb-2 flex items-center justify-between">
                <CardTitle className="text-xs font-medium">{stat.name}</CardTitle>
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
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Livestock Registry</CardTitle>
                <CardDescription>{animals.length} registered animals across all herds</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Animal</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Breed</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Type</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Age</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Health</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Owner</th>
                      </tr>
                    </thead>
                    <tbody>
                      {animals.map((animal, idx) => (
                        <tr key={`${animal.tag}-${animal.type}-${idx}`} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{animal.name}</td>
                          <td className="py-3 text-sm text-white/60">{animal.breed}</td>
                          <td className="py-3 text-sm text-white/60">{animal.type}</td>
                          <td className="py-3 text-sm text-white/60">{animal.age}</td>
                          <td className="py-3 text-sm">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${animal.health === "Excellent" ? "bg-white/10 text-white" : "bg-amber-500/20 text-amber-500"}`}>
                              {animal.health}
                            </span>
                          </td>
                          <td className="py-3 text-sm text-white/60">{animal.owner}</td>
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
                <CardTitle>Recent Advisories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {advisories.map((adv, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${adv.severity === "success" ? "bg-green-500/20 text-green-500" : adv.severity === "warning" ? "bg-amber-500/20 text-amber-500" : "bg-blue-500/20 text-blue-500"}`}>
                        <span className="w-4 h-4">{adv.type === "Health" ? "🏥" : adv.type === "Grazing" ? "🌿" : "⚠️"}</span>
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
