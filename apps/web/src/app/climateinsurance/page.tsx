"use client";

import Link from "next/link";
import { useState } from "react";
import { Shield, ShieldAlert, ShieldCheck, FileText, PiggyBank, Building, Plus, Wallet, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateInsurancePage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateInsurance · Cover",
    headline: "You are protected against drought loss.",
    explanation: "Your parametric policy covers rainfall deficit. Payout triggers automatically if rain falls below threshold.",
    cards: [
      {
        eyebrow: "ClimateInsurance",
        title: "Parametric Drought Insurance",
        body: "KES 500,000 cover. Active until 15 Dec 2026.",
        action: { label: "View policy", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateInsurance",
        title: "Instant payout available",
        body: "KES 45,000 approved — sent to M-Pesa within 2 hours.",
        action: { label: "Claim", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "plot", label: "Insured plot — 4.2 ha", x: 40, y: 55 },
      { id: "weather", label: "Weather station", x: 75, y: 50, color: "#FFD58A" },
    ],
  };

  const policies = [
    { name: "Nairobi Smallholders Co-op", product: "Parametric Drought Insurance", sumInsured: "KES 500,000", status: "Active", expiry: "2026-12-15" },
    { name: "Lake Basin Farmers Group", product: "Flood Insurance", sumInsured: "KES 750,000", status: "Active", expiry: "2026-11-30" },
    { name: "Rift Valley Growers", product: "Crop Insurance", sumInsured: "KES 320,000", status: "Active", expiry: "2027-01-15" },
  ];

  const claims = [
    { name: "Nairobi Smallholders Co-op", peril: "Drought", amount: "KES 45,000", status: "Approved", verified: "Yes" },
    { name: "Lake Basin Farmers Group", peril: "Flood", amount: "KES 72,000", status: "Processing", verified: "Pending" },
  ];

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climateinsurance"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Active Policies", value: "428", trend: "+12", unit: "active", icon: Shield },
            { name: "Claims Processed", value: "89", trend: "+23%", unit: "this month", icon: ShieldCheck },
            { name: "Total Coverage", value: "KES 45.2M", trend: "+18%", unit: "insured value", icon: PiggyBank },
            { name: "Instant Payouts", value: "KES 1.8M", trend: "+45%", unit: "paid out", icon: Wallet },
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
                <CardTitle>Active Insurance Policies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[380px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Farmer</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Product</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Sum Insured</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Expiry</th>
                      </tr>
                    </thead>
                    <tbody>
                      {policies.map((pol) => (
                        <tr key={pol.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{pol.name}</td>
                          <td className="py-3 text-sm text-white/60">{pol.product}</td>
                          <td className="py-3 text-sm text-white/60">{pol.sumInsured}</td>
                          <td className="py-3 text-sm">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{pol.status}</span>
                          </td>
                          <td className="py-3 text-sm text-white/60">{pol.expiry}</td>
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
                <CardTitle>Recent Claims</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Farmer</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Peril</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Amount</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Verified</th>
                      </tr>
                    </thead>
                    <tbody>
                      {claims.map((claim) => (
                        <tr key={claim.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{claim.name}</td>
                          <td className="py-3 text-sm text-white/60">{claim.peril}</td>
                          <td className="py-3 text-sm text-white/60">{claim.amount}</td>
                          <td className="py-3 text-sm">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${claim.status === "Approved" ? "bg-white/10 text-white" : "bg-amber-500/20 text-amber-500"}`}>
                              {claim.status}
                            </span>
                          </td>
                          <td className="py-3 text-sm">
                            <span className={`text-xs ${claim.verified === "Yes" ? "text-green-400" : "text-amber-400"}`}>
                              {claim.verified}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Insurance Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Parametric Drought Insurance", type: "Drought", price: "KES 1,200/ha", coverage: "Rainfall deficit", status: "Available" },
                    { name: "Flood Insurance", type: "Flood", price: "KES 1,800/ha", coverage: "Flood damage", status: "Available" },
                    { name: "Crop Insurance", type: "Crop Loss", price: "KES 1,500/ha", coverage: "Yield loss", status: "Available" },
                    { name: "Livestock Insurance", type: "Mortality", price: "KES 900/animal", coverage: "Animal mortality", status: "Available" },
                  ].map((ins, idx) => (
                    <div key={ins.name} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-white">{ins.name}</span>
                        <p className="text-xs text-white/60">{ins.type} · {ins.coverage}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-white">{ins.price}</span>
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{ins.status}</span>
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
