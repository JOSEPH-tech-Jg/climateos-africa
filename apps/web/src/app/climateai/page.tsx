"use client";

import Link from "next/link";
import { useState } from "react";
import { Brain, Bot, Mic, Zap, BarChart3, Search, Shield, CreditCard, Globe, Activity, DollarSign, TrendingUp, Cloud, Leaf, Droplet, Wallet, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateAIPage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateAI · AI Core",
    headline: "Ask about climate, crops, finance, or markets.",
    explanation: "16 AI models across 6 categories power every module. Speak in English or Kiswahili.",
    cards: [
      {
        eyebrow: "ClimateAI",
        title: "Ask AI Anything",
        body: "Voice-enabled assistant. Available on every page via the orb.",
        action: { label: "Ask now", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateAI",
        title: "16 models deployed",
        body: "94.2% average accuracy across all models.",
        action: { label: "View models", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "ai", label: "AI Core — active", x: 50, y: 40, color: "#FFD58A" },
    ],
  };

  const models = [
    { name: "Flood Prediction", type: "Regression", accuracy: "94.2%", status: "Active", trained: "2 days ago", category: "Climate AI" },
    { name: "Drought Prediction", type: "Regression", accuracy: "89.7%", status: "Active", trained: "1 day ago", category: "Climate AI" },
    { name: "Weather Forecasting", type: "Regression", accuracy: "91.5%", status: "Active", trained: "6 hours ago", category: "Climate AI" },
    { name: "Crop Recommendation", type: "Classification", accuracy: "91.5%", status: "Active", trained: "3 days ago", category: "Agricultural AI" },
    { name: "Credit Scoring", type: "Classification", accuracy: "92.1%", status: "Active", trained: "1 week ago", category: "Finance AI" },
    { name: "Price Prediction", type: "Regression", accuracy: "87.8%", status: "Active", trained: "4 days ago", category: "Market AI" },
  ];

  const categories = [
    { name: "Climate AI", count: 3, desc: "Drought, flood, weather prediction", icon: Cloud },
    { name: "Agricultural AI", count: 3, desc: "Yield, crop, disease, pest", icon: Leaf },
    { name: "Finance AI", count: 3, desc: "Credit, fraud, risk modeling", icon: Wallet },
    { name: "Market AI", count: 2, desc: "Price, demand forecasting", icon: DollarSign },
    { name: "Carbon AI", count: 2, desc: "Carbon estimation, reforestation", icon: Droplet },
    { name: "Government AI", count: 2, desc: "Disaster response, food security", icon: Shield },
  ];

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climateai"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Active Models", value: "16", trend: "+2", unit: "deployed", icon: Brain },
            { name: "Predictions Today", value: "12,840", trend: "+15%", unit: "predictions", icon: Bot },
            { name: "Avg Accuracy", value: "94.2%", trend: "+2.3%", unit: "overall accuracy", icon: BarChart3 },
            { name: "AI Interactions", value: "3,240", trend: "+45%", unit: "today", icon: Users },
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
            <Card className="h-full">
              <CardHeader>
                <CardTitle>AI Model Catalog</CardTitle>
                <CardDescription>{models.length} AI models across 6 categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Model</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Type</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Accuracy</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Category</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Last Trained</th>
                      </tr>
                    </thead>
                    <tbody>
                      {models.map((m) => (
                        <tr key={m.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{m.name}</td>
                          <td className="py-3 text-sm text-white/60">{m.type}</td>
                          <td className="py-3 text-sm font-medium text-white">{m.accuracy}</td>
                          <td className="py-3 text-sm text-white/60">{m.category}</td>
                          <td className="py-3 text-sm">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{m.status}</span>
                          </td>
                          <td className="py-3 text-sm text-white/60">{m.trained}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Model Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <div key={cat.name} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2">
                        <cat.icon className="w-4 h-4 text-white/60" />
                        <span className="text-sm font-medium text-white">{cat.name}</span>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="text-[10px] px-2 py-1">{cat.count} models</Badge>
                        <p className="text-[10px] text-white/60">{cat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>AI Copilot</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] border border-white/10 rounded-lg p-4 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white">Ask AI Anything</h4>
                      <p className="text-xs text-white/60">Ask about climate risks, crop recommendations, flood predictions</p>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-white">Hello! I'm your AI assistant. Ask me about climate risks, crop recommendations, flood predictions.</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3 pt-4 border-t border-white/10">
                    <input type="text" placeholder="Ask me anything about climate..." className="flex-1 text-sm px-3 py-2 rounded-lg border border-white/20 bg-white/5 focus:ring-2 focus:ring-white/50 outline-none text-white" />
                    <Button className="bg-white text-ink">
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ScenePageLayout>
  );
}
