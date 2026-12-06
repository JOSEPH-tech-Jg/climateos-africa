"use client";

import Link from "next/link";
import { useState } from "react";
import { BarChart, DollarSign, Users, Building, Truck, Package, Plus, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateMarketPage() {
  const [moment, setMoment] = useState<Moment>("harvest");

  const content = {
    eyebrow: "ClimateMarket · Prices",
    headline: "Buyers are waiting. Maize at KES 85/kg.",
    explanation: "Three buyers have open orders. Your harvest could sell in 10 days.",
    cards: [
      {
        eyebrow: "ClimateMarket",
        title: "Forward contract — maize",
        body: "East Africa Processors wants 5,000 kg at KES 90/kg.",
        action: { label: "Accept offer", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateLogistics",
        title: "Cold-chain truck available",
        body: "Book a 3-ton truck for harvest transport.",
        action: { label: "Book truck", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "buyer", label: "Buyer — Nakuru", x: 85, y: 40, color: "#FFD58A" },
      { id: "plot", label: "Your plot — 4.2 ha", x: 35, y: 60 },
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
      moduleKey="climatemarket"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Active Listings", value: "156", trend: "+12", unit: "this week", icon: BarChart },
            { name: "Active Buy Orders", value: "89", trend: "+23", unit: "open orders", icon: DollarSign },
            { name: "Active Buyers", value: "2,840", trend: "+45", unit: "verified buyers", icon: Users },
            { name: "Total Volume", value: "KES 18.5M", trend: "+22%", unit: "traded", icon: Wallet },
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
                <CardTitle>Active Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[380px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Product</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Seller</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Quantity</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Price</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: "Maize Grain", seller: "Nairobi Smallholders Co-op", quantity: "5,000 kg", price: "KES 85/kg", status: "Active" },
                        { name: "Rice Paddy", seller: "Lake Basin Farmers Group", quantity: "3,200 kg", price: "KES 110/kg", status: "Active" },
                        { name: "Wheat Grain", seller: "Rift Valley Growers", quantity: "8,000 kg", price: "KES 95/kg", status: "Active" },
                      ].map((listing) => (
                        <tr key={listing.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{listing.name}</td>
                          <td className="py-3 text-sm text-white/60">{listing.seller}</td>
                          <td className="py-3 text-sm text-white/60">{listing.quantity}</td>
                          <td className="py-3 text-sm text-white/60">{listing.price}</td>
                          <td className="py-3 text-sm">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{listing.status}</span>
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
                <CardTitle>Market Intelligence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-white">Maize Price Trend</div>
                      <p className="text-xs text-white/60">↗ KES 85/kg (+5% vs last week)</p>
                    </div>
                    <span className="text-xs font-bold text-white">↑ 5%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-white" />
                    <span className="text-xs font-medium text-white">Demand Increasing</span>
                    <span className="text-xs font-bold text-white">+12%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="text-xs font-medium text-white">Supply Decreasing</span>
                    <span className="text-xs font-bold text-white">-8%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Open Buy Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[180px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Buyer</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Product</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Quantity</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Offer</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: "East Africa Processors", product: "Maize", quantity: "10,000 kg", offer: "KES 90/kg", status: "Open" },
                        { name: "Nairobi Millers", product: "Wheat", quantity: "5,000 kg", price: "KES 100/kg", status: "Open" },
                        { name: "Lake Basin Traders", product: "Rice", quantity: "4,000 kg", price: "KES 115/kg", status: "Open" },
                      ].map((order, idx) => (
                        <tr key={order.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{order.name}</td>
                          <td className="py-3 text-sm text-white/60">{order.product}</td>
                          <td className="py-3 text-sm text-white/60">{order.quantity}</td>
                          <td className="py-3 text-sm text-white/60">{order.offer}</td>
                          <td className="py-3 text-sm">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{order.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ScenePageLayout>
  );
}
