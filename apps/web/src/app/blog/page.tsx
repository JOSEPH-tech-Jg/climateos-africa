"use client";

import { DataModeNotice } from "@/components/DataModeNotice";

const posts = [
  {
    title: "How ClimatePulse labels live and synthetic weather",
    date: "2026-11-15",
    category: "Explainer",
    excerpt:
      "Open-Meteo forecasts are live. When the provider fails, the API returns a synthetic fallback whose source is labelled, so the screen never silently substitutes a plausible number.",
  },
  {
    title: "What an indicative credit indicator is — and is not",
    date: "2026-10-22",
    category: "Explainer",
    excerpt:
      "The credit endpoint returns an indicative signal with notLenderDecision set. It is not underwriting, has not been fairness-tested, and no bank uses it in production today.",
  },
  {
    title: "Measurement, verification and registry are three different steps",
    date: "2026-09-30",
    category: "Explainer",
    excerpt:
      "A measurement record is not a carbon credit, and an internal verification is not registry issuance. Credits stay non-tradable until an authorized verifier records a registry name and ID.",
  },
  {
    title: "Why we publish no accuracy percentage yet",
    date: "2026-08-10",
    category: "Explainer",
    excerpt:
      "The 17 reference models are contract-tested but not independently validated against field outcomes. Until an evaluation report exists, the platform claims no accuracy figure.",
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
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
              Notes & Explainers
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground mt-4">Blog</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              How the platform works, where its limits are, and what evidence is still
              missing. These are explanatory notes, not announcements of measured results.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-10">
            <DataModeNotice mode="not_measured" title="Explanatory notes, not impact reports">
              No article here reports a measured deployment outcome. For the current
              status of each capability, see <a className="underline" href="/status">the status register</a>.
            </DataModeNotice>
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
