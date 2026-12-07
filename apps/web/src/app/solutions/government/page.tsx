"use client";

import { Button } from "@/components/ui/button";

export default function GovernmentSolutionsPage() {
  return (
    <div className="bg-background text-primary-foreground min-h-screen" id="main-content">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
              C
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">ClimateOS</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Africa</span>
          </div>
          <div className="flex gap-4">
            <a href="/" className="text-sm font-medium text-muted-foreground hover:text-primary-foreground transition-colors">Home</a>
            <a href="/products" className="text-sm font-medium text-muted-foreground hover:text-primary-foreground transition-colors">Products</a>
            <a href="/login" className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-primary-foreground hover:bg-surface transition-colors">Login</a>
          </div>
        </div>
      </nav>

      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
              Solutions
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground">Government Solutions</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
              National dashboards, county risk scoring, food security forecasting, climate threat heatmaps, and disaster response coordination.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary-foreground mb-4">
                <span className="w-5 h-5">🏛️</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">National Climate Dashboard</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                County and national indicators from tenant-entered records: rainfall anomaly, temperature context, food-security scores and risk screening. No official government or met-service feed is connected.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  Rainfall monitoring
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  Food security prediction
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  National risk scoring
                </li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary-foreground mb-4">
                <span className="w-5 h-5">🗺️</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">County Risk Scores</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                County-level risk scoring for drought, flood, and climate vulnerability with GIS mapping and prioritization.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  County risk scoring
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  GIS mapping
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  Alert lifecycle
                </li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-danger/10 flex items-center justify-center text-danger mb-4">
                <span className="w-5 h-5">🚨</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Disaster Response</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                Emergency planning, resource allocation, humanitarian targeting, and crisis response coordination across regions.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  Emergency planning
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  Resource allocation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-success" />
                  Humanitarian targeting
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16">
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-primary-foreground mb-4">Ready to deploy ClimateOS at the national level?</h2>
              <p className="text-muted-foreground mb-6">
                Contact our government solutions team to discuss deployment options, training, and integration with existing systems.
              </p>
              <div className="flex gap-3">
                <Button className="btn btn-primary px-8 py-3">Request Government Demo</Button>
                <Button className="btn btn-secondary px-8 py-3">Download Government Brochure</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

