"use client";

export default function AboutPage() {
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
            <a href="/climatepulse" className="text-sm font-medium text-muted-foreground hover:text-primary-foreground transition-colors">Modules</a>
            <a href="/login" className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-primary-foreground hover:bg-surface transition-colors">Login</a>
          </div>
        </div>
      </nav>

      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
              About Us
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground">About ClimateOS Africa</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
              ClimateOS Africa is an AI-powered operating system for climate resilience, food security, environmental restoration,
              agricultural finance, and agricultural commerce across Africa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary-foreground mb-4">
                <span className="w-5 h-5">🌍</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Our Mission</h3>
              <p className="text-sm text-muted-foreground line-clamp-4">
                To build the most advanced climate resilience platform ever designed for Africa, serving millions of users across all African countries.
              </p>
            </div>
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center text-success mb-4">
                <span className="w-5 h-5">🚀</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Our Vision</h3>
              <p className="text-sm text-muted-foreground line-clamp-4">
                A climate-resilient Africa where every farmer, government, and organization has access to AI-powered climate intelligence.
              </p>
            </div>
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center text-warning mb-4">
                <span className="w-5 h-5">📊</span>
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">Our Technology</h3>
              <p className="text-sm text-muted-foreground line-clamp-4">
                Built on Next.js, NestJS, TensorFlow, PyTorch, PostGIS, and Azure AI services.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold text-primary-foreground mb-6">Our Team</h2>
            <p className="text-muted-foreground mb-8">ClimateOS Africa is built by a world-class team of software architects, AI engineers, climate scientists, agronomists, fintech experts, GIS specialists, satellite data analysts, and startup founders.</p>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { name: "Dr. Sarah Chen", role: "Chief Climate Scientist", img: "🌍" },
                { name: "Marcus Kim", role: "Lead AI Engineer", img: "🤖" },
                { name: "Priya Sharma", role: "Lead Agronomist", img: "🌾" },
                { name: "Carlos Mendez", role: "Lead GIS Engineer", img: "🗺️" },
              ].map((member, idx) => (
                <div key={idx} className="glass-card p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary-foreground text-xl mx-auto mb-4">
                    {member.img}
                  </div>
                  <h4 className="text-lg font-bold text-primary-foreground">{member.name}</h4>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

