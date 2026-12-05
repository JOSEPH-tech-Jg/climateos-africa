"use client";

export default function FarmersSolutionsPage() {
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
              Solutions
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground">Farmers</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
              Climate resilience tools for farmers including farm registration, advisories, loans, insurance, and carbon earnings.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary-foreground mb-4">
                <span className="w-5 h-5">🌾</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Farm Registration</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                Register your farm, map field boundaries, register crops, and track farm health over time.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Farm mapping</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Crop registration</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Farm health score</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary-foreground mb-4">
                <span className="w-5 h-5">🌱</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Agronomic Advice</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                Get planting recommendations, irrigation advice, fertilizer optimization, and pest management support.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Planting recommendations</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Irrigation advice</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Pest management</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center text-success mb-4">
                <span className="w-5 h-5">💰</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Climate Finance</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                Access climate loans, equipment financing, input financing, and parametric insurance with AI credit scoring.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Climate loans</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Crop insurance</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Parametric insurance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

