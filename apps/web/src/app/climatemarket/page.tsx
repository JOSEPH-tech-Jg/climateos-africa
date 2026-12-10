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
    headline: "Connect produce to buyers. Prices are asking prices, not transactions.",
    explanation: "Listings and buy orders are tenant records. No exchange or settlement feed is connected.",
    cards: [
      {
        eyebrow: "ClimateMarket",
        title: "Listings and buy orders",
        body: "Record what you have and what buyers have offered. A match is a record, not a guaranteed sale.",
        action: { label: "Open marketplace", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateLogistics",
        title: "Transport records",
        body: "Book and track a logistics record. Cold-chain availability is entered by the operator.",
        action: { label: "Book truck", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "buyer", label: "Buyer — Nakuru", x: 85, y: 40, color: "#FFD58A" },
      { id: "plot", label: "Farm plot", x: 35, y: 60 },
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
            { name: "Open Listings", value: "0", trend: "", unit: "tenant records below", icon: BarChart },
            { name: "Open Buy Orders", value: "0", trend: "", unit: "tenant records below", icon: DollarSign },
            { name: "Buyers", value: "Unverified", trend: "", unit: "no identity check", icon: Users },
            { name: "Trade Volume", value: "—", trend: "", unit: "no settled total", icon: Wallet },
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
                <CardTitle>Sample listings</CardTitle>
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
                        { name: "Maize Grain", seller: "Sample seller", quantity: "Sample", price: "Asking price", status: "Example" },
                        { name: "Rice Paddy", seller: "Sample seller", quantity: "Sample", price: "Asking price", status: "Example" },
                        { name: "Wheat Grain", seller: "Sample seller", quantity: "Sample", price: "Asking price", status: "Example" },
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
                <CardTitle>Asking-price basis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-white">Price range</div>
                      <p className="text-xs text-white/60">Asking prices from open listings</p>
                    </div>
                    <span className="text-xs font-bold text-white">No live feed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="text-xs font-medium text-white">Transaction prices</span>
                    <span className="text-xs font-bold text-white">Not available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="text-xs font-medium text-white">Price forecasting</span>
                    <span className="text-xs font-bold text-white">Not validated</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Sample buy orders</CardTitle>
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
                        { name: "Sample buyer", product: "Maize", quantity: "Sample", offer: "Sample offer", status: "Example" },
                        { name: "Sample buyer", product: "Wheat", quantity: "Sample", offer: "Sample offer", status: "Example" },
                        { name: "Sample buyer", product: "Rice", quantity: "Sample", offer: "Sample offer", status: "Example" },
                      ].map((order, idx) => (
                        <tr key={`${order.name}-${order.product}-${idx}`} className="border-b border-white/10 hover:bg-white/5 transition-colors">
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
