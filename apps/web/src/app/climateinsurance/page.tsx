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
    headline: "Record policies and claims. Underwriting stays with the insurer.",
    explanation: "Drought screening is purpose-limited decision support. It is not underwriting and does not trigger a payout.",
    cards: [
      {
        eyebrow: "ClimateInsurance",
        title: "Policy records",
        body: "Track cover terms in the tenant. Issuing and pricing a policy is the insurer's licensed decision.",
        action: { label: "View policy", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateInsurance",
        title: "Claims are recorded, not settled",
        body: "Payments are simulated unless the provider is configured. No money moves in simulator mode.",
        action: { label: "Claim", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "plot", label: "Insured plot", x: 40, y: 55 },
      { id: "weather", label: "Weather station", x: 75, y: 50, color: "#FFD58A" },
    ],
  };

  const policies = [
    { name: "Nairobi Smallholders Co-op", product: "Parametric Drought Insurance", sumInsured: "Sample", status: "Example", expiry: "—" },
    { name: "Lake Basin Farmers Group", product: "Flood Insurance", sumInsured: "Sample", status: "Example", expiry: "—" },
    { name: "Rift Valley Growers", product: "Crop Insurance", sumInsured: "Sample", status: "Example", expiry: "—" },
  ];

  const claims = [
    { name: "Nairobi Smallholders Co-op", peril: "Drought", amount: "Sample", status: "Example", verified: "Manual" },
    { name: "Lake Basin Farmers Group", peril: "Flood", amount: "Sample", status: "Example", verified: "Pending" },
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
            { name: "Policy Records", value: "0", trend: "", unit: "tenant records below", icon: Shield },
            { name: "Claims Recorded", value: "0", trend: "", unit: "no settled total", icon: ShieldCheck },
            { name: "Total Coverage", value: "—", trend: "", unit: "no measured total", icon: PiggyBank },
            { name: "Payouts", value: "Simulated", trend: "", unit: "unless configured", icon: Wallet },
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
                <CardTitle>Sample policy records</CardTitle>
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
                <CardTitle>Sample claims</CardTitle>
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
                <Link
                  href="/climatefinance/claims"
                  className="mt-3 inline-flex min-h-[40px] items-center text-xs font-semibold text-[#FFE2A8] underline hover:text-white"
                >
                  Open live claim records
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Insurance Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Parametric Drought Insurance", type: "Drought", price: "Indicative", coverage: "Rainfall deficit", status: "Sample" },
                    { name: "Flood Insurance", type: "Flood", price: "Indicative", coverage: "Flood damage", status: "Sample" },
                    { name: "Crop Insurance", type: "Crop Loss", price: "Indicative", coverage: "Yield loss", status: "Sample" },
                    { name: "Livestock Insurance", type: "Mortality", price: "Indicative", coverage: "Animal mortality", status: "Sample" },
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
