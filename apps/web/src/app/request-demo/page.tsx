"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RequestDemoPage() {
  return (
    <div className="bg-background text-primary-foreground min-h-screen flex items-center justify-center px-4">
      <div className="max-w-lg glass-card p-8 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-lg font-bold mb-3">
            C
          </div>
          <h2 className="text-2xl font-bold text-primary-foreground">Request a Demo</h2>
          <p className="text-sm text-muted-foreground">
            See ClimateOS Africa in action. Our team will contact you within 24 hours to schedule a personalized demo.
          </p>
        </div>

        <form className="space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary-foreground">Full Name</label>
            <Input placeholder="John Doe" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary-foreground">Work Email</label>
            <Input type="email" placeholder="john@organization.com" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary-foreground">Organization</label>
            <Input placeholder="Your organization name" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary-foreground">Country</label>
            <select className="input-field">
              <option value="kenya">Kenya</option>
              <option value="uganda">Uganda</option>
              <option value="tanzania">Tanzania</option>
              <option value="rwanda">Rwanda</option>
              <option value="ethiopia">Ethiopia</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary-foreground">Use Case</label>
            <select className="input-field">
              <option value="government">Government Agency</option>
              <option value="ngo">NGO</option>
              <option value="bank">Bank / Financial Institution</option>
              <option value="insurer">Insurance Company</option>
              <option value="agribusiness">Agribusiness</option>
              <option value="cooperative">Cooperative</option>
              <option value="farmer">Farmer</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-primary-foreground">Additional Details</label>
            <textarea className="input-field h-24" placeholder="Tell us about your needs..." rows={4} />
          </div>
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3">
            Request Demo
          </Button>
        </form>

        <div className="mt-8 text-xs text-muted-foreground text-center">
          ClimateOS Africa - Building climate resilience across Africa
        </div>
      </div>
    </div>
  );
}
