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
    headline: "Record cooperatives, courses and jobs in one tenant.",
    explanation: "Community records are tenant-entered. ClimateOS does not verify membership, course enrolment or job listings.",
    cards: [
      {
        eyebrow: "ClimateCommunity",
        title: "Cooperative records",
        body: "Keep member and cooperative details with the rest of the tenant. No external registry check.",
        action: { label: "View coop", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
      {
        eyebrow: "ClimateCommunity",
        title: "Learning and jobs",
        body: "Publish course and job records. Listings are not verified and no placement is guaranteed.",
        action: { label: "Browse jobs", onClick: () => { document.getElementById("module-live")?.scrollIntoView({ behavior: "smooth", block: "start" }); } },
      },
    ],
    pins: [
      { id: "coop", label: "Nairobi Smallholders Co-op", x: 40, y: 55 },
      { id: "job", label: "Job center — Nairobi", x: 80, y: 45, color: "#FFD58A" },
    ],
  };

  const cooperatives = [
    { name: "Nairobi Smallholders Co-op", members: "Sample", location: "Kiambu, KE", focus: "Maize farming", status: "Example" },
    { name: "Lake Basin Farmers Group", members: "Sample", location: "Kisumu, KE", focus: "Rice farming", status: "Example" },
    { name: "Rift Valley Growers", members: "Sample", location: "Nakuru, KE", focus: "Wheat farming", status: "Example" },
    { name: "Mount Kenya Reforestation Co-op", members: "Sample", location: "Nanyuki, KE", focus: "Tree planting", status: "Example" },
  ];

  const courses = [
    { name: "Climate Literacy Basics", provider: "ClimateOS Academy", duration: "4 weeks", level: "Beginner", students: "Sample", status: "Example" },
    { name: "Sustainable Farming Practices", provider: "AgriExtension", duration: "6 weeks", level: "Intermediate", students: "Sample", status: "Example" },
  ];

  const jobs = [
    { title: "Climate Risk Analyst", company: "Sample employer", location: "Nairobi, KE", type: "Full-time", salary: "Not disclosed", posted: "Sample" },
    { title: "Sustainable Agriculture Officer", company: "Sample employer", location: "Kiambu, KE", type: "Full-time", salary: "Not disclosed", posted: "Sample" },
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
            { name: "Cooperatives", value: "0", trend: "", unit: "tenant records below", icon: Users },
            { name: "Courses", value: "0", trend: "", unit: "tenant records below", icon: BookOpen },
            { name: "Jobs", value: "0", trend: "", unit: "unverified listings", icon: Briefcase },
            { name: "Discussion Topics", value: "0", trend: "", unit: "tenant records below", icon: MessageCircle },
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
