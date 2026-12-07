"use client";

export default function NGOPage() {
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
            <h1 className="text-4xl font-bold text-primary-foreground">NGO Solutions</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
              Climate resilience tools for NGOs including farmer support, restoration tracking, carbon monitoring, and community resilience programs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary-foreground mb-4">
                <span className="w-5 h-5">👥</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Farmer Support</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                Register farmers, map fields, track crop health, and deliver agronomic advisories via mobile, SMS, and WhatsApp.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Farmer registration</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Field boundary mapping</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Agronomic advisories</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center text-success mb-4">
                <span className="w-5 h-5">🌳</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Restoration Tracking</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                Record reforestation, agroforestry, grassland and wetland restoration projects from field measurements. Satellite verification is not connected; credits stay non-tradable until a verifier records a registry name and ID.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Tree registration</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Land restoration tracking</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Carbon sequestration</li>
              </ul>
            </div>
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center text-warning mb-4">
                <span className="w-5 h-5">📊</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Impact Reporting</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                Generate reports from tenant-entered measurements. Carbon and hectare totals are not validated unless a separate verification record says so.
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Impact reporting</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Satellite verification (not connected)</li>
                <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-success" /> Audit trails</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

