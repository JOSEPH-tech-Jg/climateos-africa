"use client";

const posts = [
  {
    title: "ClimatePulse Launches in Kenya: First AI-Powered Climate Intelligence Platform",
    date: "2026-11-15",
    category: "Product Launch",
    excerpt: "ClimateOS Africa launches ClimatePulse in Kenya, bringing real-time weather monitoring, flood prediction, and drought forecasting to 5,000 farmers.",
  },
  {
    title: "How AI Credit Scoring is Transforming Agricultural Finance in East Africa",
    date: "2026-10-22",
    category: "ClimateFinance",
    excerpt: "ClimateOS Africa's AI credit scoring model helps banks assess farmer risk using satellite data, weather patterns, and historical production.",
  },
  {
    title: "Carbon Sequestration Monitoring Reaches 12.4 ktCO₂ in Rwanda",
    date: "2026-09-30",
    category: "ClimateCarbon",
    excerpt: "Community-led restoration projects in Rwanda have sequestered 12.4 ktCO₂ through validated tree planting and land restoration.",
  },
  {
    title: "Parametric Insurance Pays Out to 500 Farmers After Drought",
    date: "2026-08-10",
    category: "ClimateInsurance",
    excerpt: "Satellite-verified drought conditions triggered automatic parametric insurance payouts to 500 farmers in Turkana County.",
  },
];

export default function BlogPage() {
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
              News & Insights
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground">Blog</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
              Latest news, case studies, and insights from the ClimateOS Africa team and community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div key={post.title} className="glass-card p-6 hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded text-xs font-medium border border-border text-primary-foreground">{post.category}</span>
                  <span className="text-xs text-muted-foreground">{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                </div>
                <h3 className="text-lg font-bold text-primary-foreground mb-2">{post.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{post.excerpt}</p>
                <a href="#" className="text-sm font-semibold text-primary-foreground hover:underline flex items-center gap-1">
                  Read more <span className="w-3 h-3">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

