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
    headline: "Record shipments, vehicles and cold-chain notes.",
    explanation: "Routes, drivers and temperatures are operator-entered. No live vehicle telemetry or cold-chain sensor feed is connected.",
    cards: [
      {
        eyebrow: "ClimateLogistics",
        title: "Shipment records",
        body: "Track a booking and its status in the tenant. Location updates are manual.",
        action: { label: "Track", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateLogistics",
        title: "Cold storage records",
        body: "Capacity is entered by the facility operator, not read from a sensor.",
        action: { label: "Book", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "truck", label: "Sample route", x: 60, y: 45, color: "#FFD58A" },
      { id: "warehouse", label: "Sample cold store", x: 30, y: 65 },
    ],
  };

  const shipments = [
    { route: "Sample route", driver: "Sample", vehicle: "—", status: "Example", eta: "—", temp: "Manual" },
    { route: "Sample route", driver: "Sample", vehicle: "—", status: "Example", eta: "—", temp: "Manual" },
    { route: "Sample route", driver: "Sample", vehicle: "—", status: "Example", eta: "—", temp: "Manual" },
  ];

  const coldStorage = [
    { name: "Sample cold store", location: "Nairobi, KE", temp: "Manual", capacity: "—", status: "Example" },
    { name: "Sample cold store", location: "Mombasa, KE", temp: "Manual", capacity: "—", status: "Example" },
    { name: "Sample cold store", location: "Kisumu, KE", temp: "Manual", capacity: "—", status: "Example" },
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
            { name: "Truck Records", value: "0", trend: "", unit: "tenant records below", icon: Truck },
            { name: "Cold Stores", value: "0", trend: "", unit: "operator-entered", icon: Warehouse },
            { name: "Deliveries", value: "0", trend: "", unit: "tenant records below", icon: Package },
            { name: "Telemetry", value: "Unavailable", trend: "", unit: "no sensor feed", icon: Building },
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
                      {shipments.map((s, idx) => (
                        <tr key={`${s.route}-${idx}`} className="border-b border-white/10 hover:bg-white/5 transition-colors">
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
