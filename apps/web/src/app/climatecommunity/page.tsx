"use client";

import Link from "next/link";
import { useState } from "react";
import { Users, Handshake, BookOpen, GraduationCap, Briefcase, Plus, Shield, Clock, BarChart3, Home, CreditCard, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScenePageLayout, type Moment } from "@/components/ScenePageLayout";

export default function ClimateCommunityPage() {
  const [moment, setMoment] = useState<Moment>("now");

  const content = {
    eyebrow: "ClimateCommunity · Cooperatives",
    headline: "Your cooperative has KES 8.4M in group financing.",
    explanation: "42 cooperatives registered. Group insurance covers 128 policies.",
    cards: [
      {
        eyebrow: "ClimateCommunity",
        title: "Nairobi Smallholders Co-op",
        body: "124 members. Active. Maize farming focus.",
        action: { label: "View coop", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateCommunity",
        title: "Green Jobs — 156 open",
        body: "Climate risk analyst, sustainable agriculture officer, carbon project coordinator.",
        action: { label: "Browse jobs", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "coop", label: "Nairobi Smallholders Co-op", x: 40, y: 55 },
      { id: "job", label: "Job center — Nairobi", x: 80, y: 45, color: "#FFD58A" },
    ],
  };

  const cooperatives = [
    { name: "Nairobi Smallholders Co-op", members: "124", location: "Kiambu, KE", focus: "Maize farming", status: "Active" },
    { name: "Lake Basin Farmers Group", members: "85", location: "Kisumu, KE", focus: "Rice farming", status: "Active" },
    { name: "Rift Valley Growers", members: "200", location: "Nakuru, KE", focus: "Wheat farming", status: "Active" },
    { name: "Mount Kenya Reforestation Co-op", members: "67", location: "Nanyuki, KE", focus: "Tree planting", status: "Active" },
  ];

  const courses = [
    { name: "Climate Literacy Basics", provider: "ClimateOS Academy", duration: "4 weeks", level: "Beginner", students: "1,240", status: "Active" },
    { name: "Sustainable Farming Practices", provider: "AgriExtension", duration: "6 weeks", level: "Intermediate", students: "890", status: "Active" },
  ];

  const jobs = [
    { title: "Climate Risk Analyst", company: "ClimateOS Africa", location: "Nairobi, KE", type: "Full-time", salary: "KES 120K/month", posted: "2 days ago" },
    { title: "Sustainable Agriculture Officer", company: "Ministry of Agriculture", location: "Kiambu, KE", type: "Full-time", salary: "KES 95K/month", posted: "1 week ago" },
  ];

  return (
    <ScenePageLayout
      moment={moment}
      eyebrow={content.eyebrow}
      headline={content.headline}
      explanation={content.explanation}
      cards={content.cards}
      pins={content.pins}
      moduleKey="climatecommunity"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Cooperatives", value: "42", trend: "+5", unit: "registered", icon: Users },
            { name: "Active Courses", value: "18", trend: "+3", unit: "active", icon: BookOpen },
            { name: "Green Jobs", value: "156", trend: "+23", unit: "open", icon: Briefcase },
            { name: "Discussion Topics", value: "312", trend: "+45", unit: "this week", icon: MessageCircle },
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
                <CardTitle>Community Cooperatives</CardTitle>
                <CardDescription>{cooperatives.length} active cooperatives</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        <th className="pb-3 text-xs font-medium text-white/60">Cooperative</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Members</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Location</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Focus</th>
                        <th className="pb-3 text-xs font-medium text-white/60">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cooperatives.map((c) => (
                        <tr key={c.name} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-sm font-medium text-white">{c.name}</td>
                          <td className="py-3 text-sm text-white/60">{c.members}</td>
                          <td className="py-3 text-sm text-white/60">{c.location}</td>
                          <td className="py-3 text-sm text-white/60">{c.focus}</td>
                          <td className="py-3 text-sm">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white">{c.status}</span>
                          </td>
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
                <CardTitle>Featured Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {courses.map((c, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-medium text-white">{c.name}</span>
                        <Badge variant="secondary" className="text-[10px] px-2 py-1">{c.level}</Badge>
                      </div>
                      <p className="text-xs text-white/60">{c.provider} · {c.duration}</p>
                      <span className="text-xs text-white/60">{c.students} students</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Featured Green Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {jobs.map((job, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-medium text-white">{job.title}</span>
                        <Badge variant="secondary" className="text-[10px] px-2 py-1">{job.type}</Badge>
                      </div>
                      <p className="text-xs text-white/60">{job.company} · {job.location}</p>
                      <span className="text-xs font-bold text-white">{job.salary}</span>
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
