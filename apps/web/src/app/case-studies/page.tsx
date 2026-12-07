"use client";

import { DataModeNotice } from "@/components/DataModeNotice";

/**
 * These are illustrative deployment scenarios, not customer case studies.
 * They describe how the modules would be used and what a real deployment
 * would require. No measured outcome, user count or financial figure is
 * claimed: none has been independently verified.
 */
const scenarios = [
  {
    name: "Smallholder cooperative",
    country: "Kenya",
    description:
      "A cooperative uses ClimatePulse for county weather alerts and ClimateShield to keep farm and advisory records. A live deployment needs farmer consent, a validated advisory process and a working SMS sender.",
    tags: ["ClimatePulse", "ClimateShield"],
    image: "🇰🇪",
  },
  {
    name: "Landscape restoration",
    country: "Uganda",
    description:
      "A restoration programme records projects, trees and measurements in ClimateCarbon. Credits stay internal until an authorized verifier records a registry name and ID; ClimateOS does not query a registry API.",
    tags: ["ClimateCarbon", "ClimateShield"],
    image: "🇺🇬",
  },
  {
    name: "Market connection",
    country: "Tanzania",
    description:
      "Producers and buyers use ClimateMarket listings, buy orders and contracts. Prices shown are seller asking prices from open listings, not completed transaction prices or an exchange feed.",
    tags: ["ClimateMarket", "ClimateFinance"],
    image: "🇹🇿",
  },
  {
    name: "Flood early warning",
    country: "Rwanda",
    description:
      "County operators record hazard outlooks and issue alert records through ClimatePulse and ClimateGov. Official warning distribution depends on a national met or hydrology feed, which is not connected.",
    tags: ["ClimatePulse", "ClimateGov"],
    image: "🇷🇼",
  },
  {
    name: "Drought response planning",
    country: "Ethiopia",
    description:
      "Government and NGO users read a county food-security outlook built from tenant-entered assessments. When no assessment exists the API returns `insufficient_data` rather than inventing a ranking.",
    tags: ["ClimatePulse", "ClimateGov"],
    image: "🇪🇹",
  },
];

export default function CaseStudiesPage() {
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
            <a href="/login" className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-primary-foreground hover:bg-surface transition-colors">Login</a>
          </div>
        </div>
      </nav>

      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
              Illustrative scenarios
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground mt-4">Deployment Scenarios</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              How the modules are designed to be used across Kenya, Uganda, Tanzania,
              Rwanda and Ethiopia. These are not customer case studies and carry no
              measured outcomes.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-10">
            <DataModeNotice
              mode="not_measured"
              title="Illustrative scenarios, not verified impact"
            >
              No deployment described here has been independently evaluated. There are
              no registered-user, hectare, loan, trade or beneficiary figures on this
              page because none has been measured and reviewed. The current status of
              each capability is in <a className="underline" href="/status">the status register</a>.
            </DataModeNotice>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {scenarios.map((scenario) => (
              <div key={scenario.name} className="glass-card p-6 hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl">{scenario.image}</span>
                  <span className="text-sm font-medium text-primary-foreground">{scenario.country}</span>
                </div>
                <h3 className="text-lg font-bold text-primary-foreground mb-2">{scenario.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{scenario.description}</p>
                <div className="flex flex-wrap gap-2">
                  {scenario.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded text-xs font-medium border border-border text-muted-foreground">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
