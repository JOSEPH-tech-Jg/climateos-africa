"use client";

import Link from "next/link";
import { useState } from "react";
import { Truck, Package, MapPin, Clock, Warehouse, Plus, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateLogisticsPage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateLogistics · Transport",
    headline: "Your truck is in transit to Mombasa.",
    explanation: "TRK-001 is 4 hours from delivery. Cold chain temperature is stable at -18°C.",
    cards: [
      {
        eyebrow: "ClimateLogistics",
        title: "TRK-001 — In Transit",
        body: "Nairobi → Mombasa. ETA: 4 hours. Temperature: -18°C.",
        action: { label: "Track", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateLogistics",
        title: "Cold storage available",
        body: "Nairobi Cold Store A has 15% capacity free.",
        action: { label: "Book", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "truck", label: "TRK-001 — Nairobi → Mombasa", x: 60, y: 45, color: "#FFD58A" },
      { id: "warehouse", label: "Nairobi Cold Store A", x: 30, y: 65 },
    ],
  };

  const shipments = [
    { route: "Nairobi → Mombasa", driver: "John Kamau", vehicle: "TRK-001", status: "In Transit", eta: "4 hrs", temp: "-18°C" },
    { route: "Nakuru → Kisumu", driver: "Sarah Wanjiku", vehicle: "TRK-012", status: "Loading", eta: "2 hrs", temp: "-20°C" },
    { route: "Eldoret → Nairobi", driver: "David Ochieng", vehicle: "TRK-007", status: "Delivered", eta: "Completed", temp: "N/A" },
  ];

  const coldStorage = [
    { name: "Nairobi Cold Store A", location: "Nairobi, KE", temp: "-18°C", capacity: "85%", status: "Available" },
    { name: "Mombasa Cold Storage", location: "Mombasa, KE", temp: "-20°C", capacity: "92%", status: "Limited" },
    { name: "Kisumu Cold Chain", location: "Kisumu, KE", temp: "-15°C", capacity: "78%", status: "Available" },
  ];

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climatelogistics"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Active Trucks", value: "42", trend: "+12", unit: "on road", icon: Truck },
            { name: "Cold Storage", value: "8", trend: "+2", unit: "facilities", icon: Warehouse },
            { name: "Active Deliveries", value: "156", trend: "+23", unit: "in transit", icon: Package },
            { name: "Warehouses", value: "24", trend: "+5", unit: "operational", icon: Building },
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
                <CardTitle>Active Shipments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[380px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Route</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Driver</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Vehicle</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                        <th className="pb-3 text-xs font-medium text-white/60">ETA</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipments.map((s) => (
                        <tr key={s.route} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{s.route}</td>
                          <td className="py-3 text-sm text-white/60">{s.driver}</td>
                          <td className="py-3 text-sm text-white/60">{s.vehicle}</td>
                          <td className="py-3 text-sm">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${s.status === "Delivered" ? "bg-white/10 text-white" : s.status === "In Transit" ? "bg-blue-500/20 text-blue-500" : "bg-amber-500/20 text-amber-500"}`}>
                              {s.status}
                            </span>
                          </td>
                          <td className="py-3 text-sm text-white/60">{s.eta}</td>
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
                <CardTitle>Active Truck Bookings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { truck: "TRK-001", type: "3-Ton Truck", route: "Nairobi → Mombasa", status: "Active", date: "Today 8:00 AM" },
                    { truck: "TRK-012", type: "5-Ton Truck", route: "Nakuru → Kisumu", status: "Loading", date: "Today 9:30 AM" },
                    { truck: "TRK-007", type: "2-Ton Van", route: "Eldoret → Nairobi", status: "Delivered", date: "Today 6:15 AM" },
                  ].map((t, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-white">{t.truck}</span>
                        <p className="text-xs text-white/60">{t.type} · {t.route}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs font-medium ${t.status === "Delivered" ? "text-green-400" : t.status === "Loading" ? "text-amber-400" : "text-blue-400"}`}>{t.status}</span>
                        <span className="text-[10px] text-white/60">{t.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Cold Storage Facilities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {coldStorage.map((c, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-white">{c.name}</span>
                        <p className="text-xs text-white/60">{c.location}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-white">{c.temp}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${c.status === "Available" ? "bg-white/10 text-white" : "bg-amber-500/20 text-amber-500"}`}>
                          {c.status}
                        </span>
                        <span className="text-[10px] text-white/60">{c.capacity} capacity</span>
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
