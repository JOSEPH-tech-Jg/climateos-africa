"use client";

const caseStudies = [
  {
    name: "Kenya Smallholder Cooperative",
    country: "Kenya",
    description: "5,000 farmers registered, 30% increase in yield prediction accuracy, KES 5M in climate loans disbursed.",
    tags: ["Kenya", "ClimatePulse", "ClimateShield"],
    image: "🇰🇪",
  },
  {
    name: "Uganda Restoration Project",
    country: "Uganda",
    description: "500 hectares restored, 12.4 ktCO₂ sequestered, 200 farmers earning carbon revenue.",
    tags: ["Uganda", "ClimateCarbon", "ClimateShield"],
    image: "🇺🇬",
  },
  {
    "name": "Tanzania Market Connect",
    country: "Tanzania",
    description: "2,000 producers connected to buyers, KES 15M in agricultural trade, 15% price increase for farmers.",
    tags: ["Tanzania", "ClimateMarket", "ClimateFinance"],
    image: "🇹🇿",
  },
  {
    "name": "Rwanda Flood Early Warning",
    country: "Rwanda",
    description: "12,000 households reached with flood early warnings, 40% reduction in flood-related crop losses.",
    tags: ["Rwanda", "ClimatePulse", "ClimateGov"],
    image: "🇷🇼",
  },
  {
    "name": "Ethiopia Drought Response",
    country: "Ethiopia",
    description: "Emergency response coordinated for drought-affected regions, reaching 500,000 beneficiaries.",
    tags: ["Ethiopia", "ClimatePulse", "ClimateGov"],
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
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
              Case Studies
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground">Impact Stories</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
              How ClimateOS Africa is helping communities across Kenya, Uganda, Tanzania, Rwanda, and Ethiopia build climate resilience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((caseStudy) => (
              <div key={caseStudy.name} className="glass-card p-6 hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl">{caseStudy.image}</span>
                  <span className="text-sm font-medium text-primary-foreground">{caseStudy.country}</span>
                </div>
                <h3 className="text-lg font-bold text-primary-foreground mb-2">{caseStudy.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{caseStudy.description}</p>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.tags.map((tag) => (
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

