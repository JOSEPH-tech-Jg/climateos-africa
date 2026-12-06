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
    headline: "Bessie needs her rabies booster today.",
    explanation: "Vaccination is due. Schedule a vet visit to keep your herd healthy.",
    cards: [
      {
        eyebrow: "ClimateLivestock",
        title: "Vaccination due — Bessie",
        body: "Rabies booster is overdue. Book a vet visit this week.",
        action: { label: "Book vet", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateLivestock",
        title: "Pasture rotation",
        body: "Move herd to North pasture — grass is ready.",
        action: { label: "Rotate", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "herd", label: "Herd — north pasture", x: 70, y: 45, color: "#FFD58A" },
      { id: "water", label: "Water point", x: 85, y: 50 },
    ],
  };

  const animals = [
    { name: "Bessie", breed: "Holstein", type: "Dairy Cow", age: "4 years", health: "Excellent", owner: "Nairobi Co-op", tag: "KE-001" },
    { name: "Thunder", breed: "Boran", type: "Beef Cattle", age: "3 years", health: "Good", owner: "Rift Valley Growers", tag: "KE-002" },
    { name: "Luna", breed: "Dorper", type: "Sheep", age: "2 years", health: "Good", owner: "Lake Basin Farmers", tag: "KE-003" },
    { name: "Max", breed: "Boer", type: "Goat", age: "1 year", health: "Excellent", owner: "Western Co-op", tag: "KE-004" },
  ];

  const advisories = [
    { type: "Health", title: "Vaccination Due", detail: "Bessie - Rabies booster due", time: "1 day ago", severity: "warning" },
    { type: "Grazing", title: "Pasture Rotation", detail: "Move herd to North pasture", time: "2 days ago", severity: "info" },
    { type: "Health", title: "Pregnancy Check", detail: "Luna - Pregnancy confirmed", time: "3 days ago", severity: "success" },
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
            { name: "Registered Animals", value: "1,240", trend: "+12", unit: "this month", icon: Users },
            { name: "Managed Herds", value: "85", trend: "+5", unit: "active herds", icon: Users },
            { name: "Health Checks", value: "340", trend: "+18", unit: "this month", icon: Stethoscope },
            { name: "Milk Production", value: "12.4k L", trend: "+8%", unit: "daily", icon: Droplet },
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
                      {animals.map((animal) => (
                        <tr key={animal.tag} className="border-b border-white/10 hover:bg-white/5 transition-colors">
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
