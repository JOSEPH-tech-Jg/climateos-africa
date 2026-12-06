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
    headline: "KES 25,000 input loan pre-approved.",
    explanation: "Accept now to buy seeds and fertilizer before the planting window opens.",
    cards: [
      {
        eyebrow: "ClimateFinance",
        title: "Input loan — KES 25,000",
        body: "9.5% rate, 6-month term. Funds available instantly via M-Pesa.",
        action: { label: "Accept loan", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateFinance",
        title: "Credit score: 642",
        body: "Your score improved by 12 points this month.",
        action: { label: "View details", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "plot", label: "Your plot — 4.2 ha", x: 40, y: 55 },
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
            { name: "Active Loans", value: "42", trend: "+5", unit: "this month", icon: Wallet },
            { name: "Portfolio Value", value: "KES 18.2M", trend: "+12%", unit: "outstanding", icon: Wallet },
            { name: "Insurance Policies", value: "128", trend: "+8", unit: "active", icon: Shield },
            { name: "Avg Credit Score", value: "642", trend: "+12", unit: "points", icon: CreditCard },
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
                <CardTitle>Active Loans</CardTitle>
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
                        { name: "Nairobi Smallholders Co-op", product: "Climate Loan", amount: "KES 50,000", rate: "9.5%", status: "Active" },
                        { name: "Lake Basin Farmers Group", product: "Solar Irrigation", amount: "KES 75,000", rate: "8.0%", status: "Active" },
                        { name: "Rift Valley Growers", product: "Equipment Financing", amount: "KES 120,000", rate: "10.0%", status: "Pending" },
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
                    { name: "Parametric Drought Insurance", type: "Drought", price: "KES 1,200", status: "Active" },
                    { name: "Flood Insurance", type: "Flood", price: "KES 1,800", status: "Active" },
                    { name: "Crop Insurance", type: "Crop Loss", price: "KES 1,500", status: "Active" },
                    { name: "Livestock Insurance", type: "Mortality", price: "KES 900", status: "Available" },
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
