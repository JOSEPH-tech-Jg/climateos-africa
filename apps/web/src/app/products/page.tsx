"use client";

const modules = [
  { name: "ClimatePulse", icon: "⌖", color: "text-primary-foreground border-primary/20 bg-primary/5", desc: "Climate intelligence engine - weather monitoring, rainfall prediction, flood/drought forecasting, soil moisture monitoring, pest detection, deforestation detection, wildfire detection.", features: ["Weather monitoring", "Rainfall prediction", "Flood prediction", "Drought prediction", "Soil moisture monitoring", "Pest detection"], users: ["Government", "NGO", "Insurer", "Bank"] },
  { name: "ClimateShield", icon: "⌂", color: "text-primary border-primary/20 bg-primary/5", desc: "Farmer resilience - farm registration, field mapping, crop registration, livestock registration, AI advisory features.", features: ["Farmer registration", "Farm mapping", "Field mapping", "Crop registration", "Livestock registration", "Irrigation recommendations"], users: ["Farmers", "Cooperatives", "Extension teams"] },
  { name: "ClimateFinance", icon: "◈", color: "text-warning border-warning/20 bg-warning/5", desc: "Climate-smart financial services - climate loans, agricultural loans, equipment financing, solar irrigation financing, input financing, AI credit scoring.", features: ["Climate loans", "Agricultural loans", "Equipment financing", "AI credit scoring", "Parametric insurance", "Instant payouts"], users: ["Banks", "MFIs", "Insurers", "Farmers"] },
  { name: "ClimateCarbon", icon: "♧", color: "text-success border-success/20 bg-success/5", desc: "Turn environmental restoration into income - tree registration, land restoration tracking, carbon sequestration monitoring, soil carbon measurement, biodiversity scoring.", features: ["Tree registration", "Land restoration tracking", "Carbon sequestration monitoring", "Carbon marketplace", "Biodiversity scoring", "Revenue tracking"], users: ["Farmers", "Community groups", "Carbon buyers"] },
  { name: "ClimateMarket", icon: "⇄", color: "text-primary border-primary/20 bg-primary/5", desc: "Connect producers directly to buyers - product listing, buyer marketplace, auction marketplace, contract farming, price prediction, demand forecasting.", features: ["Product listing", "Buyer marketplace", "Auction marketplace", "Contract farming", "Price prediction", "Transport optimization"], users: ["Farmers", "Cooperatives", "Retailers", "Exporters"] },
  { name: "ClimateLivestock", icon: "🐄", color: "text-primary border-primary/20 bg-primary/5", desc: "Livestock registry - animal registration, herd management, livestock identification, monitoring, intelligence, marketplace.", features: ["Animal registration", "Herd management", "Livestock identification", "Health monitoring", "Grazing tracking", "Migration tracking"], users: ["Farmers", "Cooperatives", "Livestock traders"] },
  { name: "ClimateInsurance", icon: "🛡️", color: "text-danger border-danger/20 bg-danger/5", desc: "Crop insurance, livestock insurance, property insurance - AI claims with satellite verification.", features: ["Parametric drought insurance", "Flood insurance", "Livestock insurance", "Crop insurance", "Automated claims", "Satellite verification"], users: ["Farmers", "Insurers", "Banks"] },
  { name: "ClimateLogistics", icon: "🚚", color: "text-primary border-primary/20 bg-primary/5", desc: "Transportation, warehousing, cold chain, distribution - truck matching, cold storage booking, warehouse booking.", features: ["Truck matching", "Cold storage booking", "Warehouse booking", "Transport optimization", "Delivery tracking", "Logistics coordination"], users: ["Farmers", "Cooperatives", "Processors", "Exporters"] },
  { name: "ClimateWater", icon: "💧", color: "text-primary border-primary/20 bg-primary/5", desc: "Water infrastructure - weather monitoring, soil moisture monitoring, water resource monitoring, river and dam monitoring.", features: ["Weather monitoring", "Soil moisture monitoring", "River monitoring", "Dam monitoring", "Wildfire detection", "Deforestation detection"], users: ["Government", "NGO", "Farmers"] },
  { name: "ClimateGov", icon: "🏛️", color: "text-danger border-danger/20 bg-danger/5", desc: "Government command center - government dashboard, county dashboard, NGO dashboard, insurance dashboard, bank dashboard.", features: ["Government dashboard", "County dashboard", "NGO dashboard", "Insurance dashboard", "Bank dashboard", "Food security forecasting"], users: ["Government", "NGOs", "Insurers", "Banks"] },
  { name: "ClimateCommunity", icon: "👥", color: "text-primary border-primary/20 bg-primary/5", desc: "Connect producers directly to buyers - product listing, buyer marketplace, auction marketplace, contract farming.", features: ["Tree registration", "Land restoration tracking", "Carbon sequestration monitoring", "Soil carbon measurement", "Biodiversity scoring", "Revenue tracking"], users: ["Farmers", "Community groups", "Cooperatives"] },
  { name: "ClimateAI", icon: "🤖", color: "text-primary border-primary/20 bg-primary/5", desc: "AI-powered operating system - crop recommendation AI, disease detection AI, flood prediction AI, drought prediction AI, yield forecast AI, carbon measurement AI, agricultural credit scoring AI, market demand forecast AI.", features: ["Crop recommendation AI", "Disease detection AI", "Flood prediction AI", "Drought prediction AI", "Yield forecast AI", "Carbon measurement AI"], users: ["All modules"] },
];

export default function ProductsPage() {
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
            <a href="/products" className="text-sm font-medium text-primary-foreground">Products</a>
            <a href="/login" className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-primary-foreground hover:bg-surface transition-colors">Login</a>
          </div>
        </div>
      </nav>

      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
              Products
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground">All Product Modules</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
              ClimateOS Africa consists of 12 product modules sharing a common data layer with identity, consent, geospatial data, events, and audit foundations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {modules.map((module, idx) => (
              <div key={module.name} className="glass-card p-6 hover:border-primary/50 transition-colors group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-surface border border-border">
                    <span className="text-lg">{module.icon}</span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-foreground">{module.name}</span>
                </div>
                <h3 className="text-xl font-bold text-primary-foreground mb-2">{module.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{module.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {module.users.map((user, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-xs font-medium border border-border text-muted-foreground">{user}</span>
                  ))}
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Key Features</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {module.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

