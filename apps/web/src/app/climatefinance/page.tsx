"use client";

import Link from "next/link";
import { useState } from "react";
import { Wallet, Shield, CreditCard, TrendingUp, PiggyBank, Building, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateFinancePage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateFinance · Loans",
    headline: "Record loans and applications. Settlement stays with licensed partners.",
    explanation: "The credit indicator is decision support, not underwriting. M-Pesa is simulated unless the provider is configured.",
    cards: [
      {
        eyebrow: "ClimateFinance",
        title: "Loan and application records",
        body: "Request and track a loan record in the tenant. No funds move while payments are in simulator mode.",
        action: { label: "Open records", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateFinance",
        title: "Indicative credit indicator",
        body: "Returns notLenderDecision: true. It is not underwriting and no bank uses it in production today.",
        action: { label: "View details", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "plot", label: "Farm plot", x: 40, y: 55 },
      { id: "bank", label: "Nearest lender", x: 75, y: 45, color: "#FFD58A" },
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
      moduleKey="climatefinance"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Active Loan Records", value: "0", trend: "", unit: "tenant records below", icon: Wallet },
            { name: "Portfolio Value", value: "—", trend: "", unit: "no settled total", icon: Wallet },
            { name: "Insurance Records", value: "0", trend: "", unit: "tenant records below", icon: Shield },
            { name: "Credit Indicator", value: "Indicative", trend: "", unit: "not a decision", icon: CreditCard },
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
                <CardTitle>Sample loan records</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[380px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Farmer</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Product</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Amount</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Rate</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: "Nairobi Smallholders Co-op", product: "Climate Loan", amount: "Sample", rate: "Indicative", status: "Example" },
                        { name: "Lake Basin Farmers Group", product: "Solar Irrigation", amount: "Sample", rate: "Indicative", status: "Example" },
                        { name: "Rift Valley Growers", product: "Equipment Financing", amount: "Sample", rate: "Indicative", status: "Example" },
                      ].map((loan) => (
                        <tr key={loan.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{loan.name}</td>
                          <td className="py-3 text-sm text-white/60">{loan.product}</td>
                          <td className="py-3 text-sm text-white/60">{loan.amount}</td>
                          <td className="py-3 text-sm text-white/60">{loan.rate}</td>
                          <td className="py-3 text-sm">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{loan.status}</span>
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
                <CardTitle>Credit Score Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] relative">
                  <div className="absolute inset-0 flex items-end justify-between gap-2 px-2">
                    {[650, 620, 720, 580, 710, 640, 590, 680].map((score, i) => (
                      <div key={i} className="flex flex-col items-center justify-end h-full gap-1">
                        <div className={`w-4 bg-white rounded-t-md`} style={{ height: ((score / 720) * 100) + '%' }}></div>
                        <span className="text-[10px] text-white/60">{score}</span>
                      </div>
                    ))}
                  </div>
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
                    { name: "Parametric Drought Insurance", type: "Drought", price: "Indicative", status: "Sample" },
                    { name: "Flood Insurance", type: "Flood", price: "Indicative", status: "Sample" },
                    { name: "Crop Insurance", type: "Crop Loss", price: "Indicative", status: "Sample" },
                    { name: "Livestock Insurance", type: "Mortality", price: "Indicative", status: "Sample" },
                  ].map((ins, idx) => (
                    <div key={ins.name} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <strong className="text-sm text-white">{ins.name}</strong>
                        <span className="text-xs text-white/60 block">{ins.type}</span>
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
