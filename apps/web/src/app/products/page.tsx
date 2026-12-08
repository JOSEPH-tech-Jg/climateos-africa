import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  CloudSun,
  Compass,
  Droplets,
  Handshake,
  Leaf,
  Map,
  Shield,
  Sprout,
  Truck,
  Users,
  Wallet,
} from "lucide-react";

const modules = [
  {
    name: "ClimatePulse",
    category: "Climate intelligence",
    icon: CloudSun,
    tone: "amber",
    status: "Live weather",
    href: "/climatepulse",
    summary: "Weather context and alert workflows for climate-aware decisions.",
    capabilities: [
      "Provider weather forecast",
      "Saved observation and alert records",
      "Rule-based weather guidance",
    ],
    boundary: "Not an official warning service or validated hazard-prediction system.",
  },
  {
    name: "ClimateShield",
    category: "Farmer resilience",
    icon: Sprout,
    tone: "green",
    status: "Working foundation",
    href: "/climateshield",
    summary: "A foundation for farmer, farm, field, and advisory workflows.",
    capabilities: [
      "Farmer and farm records",
      "Field and crop information",
      "Advisory records",
    ],
    boundary: "Advanced mapping, identity credentials, and agronomy models are not yet live.",
  },
  {
    name: "ClimateFinance",
    category: "Responsible finance",
    icon: Wallet,
    tone: "violet",
    status: "Record workflows",
    href: "/climatefinance",
    summary: "Organize agricultural finance requests and related records.",
    capabilities: [
      "Loan application records",
      "Purpose, amount, and term capture",
      "Partner decision status fields",
    ],
    boundary: "No autonomous underwriting, investment marketplace, or live payment promise.",
  },
  {
    name: "ClimateInsurance",
    category: "Risk protection",
    icon: Shield,
    tone: "blue",
    status: "Record workflows",
    href: "/climateinsurance",
    summary: "Track policy and claim information in a shared workflow.",
    capabilities: [
      "Crop, livestock, and property policy records",
      "Claim records",
      "Evidence references",
    ],
    boundary: "No satellite verification, automated adjudication, or guaranteed payout.",
  },
  {
    name: "ClimateCarbon",
    category: "Ecosystem restoration",
    icon: Leaf,
    tone: "green",
    status: "Early foundation",
    href: "/climatecarbon",
    summary: "Keep restoration project and environmental measurement records.",
    capabilities: [
      "Project and measurement records",
      "Method and status fields",
      "Tenant-scoped data",
    ],
    boundary: "Records are not independent verification or issued, tradable carbon credits.",
  },
  {
    name: "ClimateMarket",
    category: "Market access",
    icon: Handshake,
    tone: "amber",
    status: "Record workflows",
    href: "/climatemarket",
    summary: "Capture produce listings and buyer-order records.",
    capabilities: [
      "Product listing records",
      "Quantity and price capture",
      "Order records",
    ],
    boundary: "No live market feed, verified buyer network, or price forecasting.",
  },
  {
    name: "ClimateLivestock",
    category: "Livestock resilience",
    icon: Users,
    tone: "green",
    status: "Record workflows",
    href: "/climatelivestock",
    summary: "Maintain animal and herd information alongside farm operations.",
    capabilities: [
      "Animal and herd records",
      "Identification and species fields",
      "Manual health information",
    ],
    boundary: "No connected tracking devices or validated disease prediction.",
  },
  {
    name: "ClimateLogistics",
    category: "Movement and storage",
    icon: Truck,
    tone: "blue",
    status: "Record workflows",
    href: "/climatelogistics",
    summary: "Coordinate transport, storage, and delivery records.",
    capabilities: [
      "Truck and warehouse bookings",
      "Inventory and cold-storage records",
      "Delivery status records",
    ],
    boundary: "No live fleet telemetry or automated route optimization.",
  },
  {
    name: "ClimateWater",
    category: "Water resilience",
    icon: Droplets,
    tone: "blue",
    status: "Record workflows",
    href: "/climatewater",
    summary: "Organize water-resource, irrigation, and allocation information.",
    capabilities: [
      "Water asset and risk records",
      "Irrigation and allocation records",
      "Shortage and demand fields",
    ],
    boundary: "No live sensor network or operational shortage forecast.",
  },
  {
    name: "ClimateGov",
    category: "Public planning",
    icon: Map,
    tone: "violet",
    status: "Early foundation",
    href: "/climategov",
    summary: "A starting point for county climate and planning records.",
    capabilities: [
      "County and adaptation records",
      "Climate-score fields",
      "Emergency-planning records",
    ],
    boundary: "Not yet a live national food-security command center.",
  },
  {
    name: "ClimateCommunity",
    category: "Collective resilience",
    icon: Users,
    tone: "green",
    status: "Working foundation",
    href: "/climatecommunity",
    summary: "Support cooperative and community-program administration.",
    capabilities: [
      "Cooperative records",
      "Group program records",
      "Community learning workflows",
    ],
    boundary: "Records do not themselves create pooled finance or insurance.",
  },
  {
    name: "ClimateAI",
    category: "Decision support",
    icon: Compass,
    tone: "violet",
    status: "Early foundation",
    href: "/climateai",
    summary: "A model registry and configurable decision-support entry point.",
    capabilities: [
      "Model registry",
      "Rules-based advice fallback",
      "Configurable AI provider integration",
    ],
    boundary: "No claim of independently validated crop, hazard, credit, or yield models.",
  },
];

const toneClasses: Record<string, string> = {
  amber: "border-[#f1c77f]/20 bg-[#f1c77f]/[0.08] text-[#ffe2a8]",
  green: "border-[#b8d7a2]/20 bg-[#b8d7a2]/[0.08] text-[#c8e3b4]",
  violet: "border-[#b8a5e8]/20 bg-[#b8a5e8]/[0.08] text-[#d0c1f3]",
  blue: "border-[#92c6d6]/20 bg-[#92c6d6]/[0.08] text-[#b8dfeb]",
};

export default function ProductsPage() {
  return (
    <main id="main-content" className="min-h-screen overflow-hidden bg-[#100b1b] text-white">
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-[#bf7e3a]/[0.12] blur-[120px]" />
        <div className="absolute -right-40 top-[28rem] h-[34rem] w-[34rem] rounded-full bg-[#477d72]/[0.12] blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
      </div>

      <header className="relative z-10 border-b border-white/[0.08]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="group flex items-center gap-3" aria-label="ClimateOS Africa home">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#f1c77f]/25 bg-[#f1c77f]/10 font-display text-xl font-bold text-[#ffe2a8] transition group-hover:rotate-[-6deg]">
              C
            </span>
            <span>
              <span className="block text-sm font-bold tracking-tight">ClimateOS</span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45">
                Africa · The Living Land
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-5">
            <Link href="/about" className="hidden text-sm text-white/60 transition hover:text-white sm:block">
              About
            </Link>
            <Link href="/products" aria-current="page" className="hidden text-sm font-semibold text-[#ffe2a8] sm:block">
              Platform
            </Link>
            <Link href="/login" className="text-sm text-white/60 transition hover:text-white">
              Sign in
            </Link>
            <Link
              href="/request-demo"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#ffe2a8] px-4 text-xs font-bold text-[#21172a] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Talk to our team <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </header>

      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-24">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f1c77f]/20 bg-[#f1c77f]/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffe2a8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b7d59f]" />
            One platform · connected climate workflows
          </div>
          <h1 className="mt-7 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-7xl">
            From climate
            <br />
            <span className="bg-gradient-to-r from-[#ffe2a8] via-[#dcae72] to-[#a9d2be] bg-clip-text text-transparent">
              insight to action.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
            A shared foundation for climate intelligence, farm workflows, public
            planning, and resilience services. Each module below shows what this
            build supports today—and what still needs to be built and validated.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/climatepulse"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#ffe2a8] px-5 text-sm font-bold text-[#21172a] transition hover:-translate-y-0.5 hover:shadow-[0_12px_35px_-12px_rgba(255,226,168,0.6)]"
            >
              Explore ClimatePulse <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-5 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:bg-white/[0.07]"
            >
              Understand the vision <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-3 rounded-[24px] border border-white/10 bg-white/[0.035] p-4 sm:grid-cols-3 sm:p-5">
          {[
            ["01", "Understand conditions", "Weather sources, observations, and local context."],
            ["02", "Coordinate response", "Shared records and workflows across organizations."],
            ["03", "Build with evidence", "Add prediction and finance only as validation matures."],
          ].map(([number, title, detail]) => (
            <div key={number} className="flex gap-3 rounded-2xl p-3 sm:p-4">
              <span className="font-display text-sm text-[#ffe2a8]/70">{number}</span>
              <div>
                <h2 className="text-sm font-semibold text-white">{title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-white/50">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffe2a8]">
              Platform capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Twelve connected modules
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-white/45">
            The status describes the current codebase, not the long-term ambition.
            Forecasts and records are not automatically verified decisions.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((module, index) => {
            const Icon = module.icon;
            return (
              <article
                key={module.name}
                className="group relative overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#191322]/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#21192c] hover:shadow-[0_24px_70px_-35px_rgba(0,0,0,0.9)] sm:p-6"
              >
                <div className="absolute right-0 top-0 h-32 w-32 translate-x-12 -translate-y-12 rounded-full bg-white/[0.025] blur-2xl transition group-hover:bg-white/[0.06]" />
                <div className="relative flex items-start justify-between gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${toneClasses[module.tone]}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white/55">
                    {module.status}
                  </span>
                </div>
                <p className="relative mt-5 text-[9px] font-bold uppercase tracking-[0.19em] text-white/40">
                  {String(index + 1).padStart(2, "0")} · {module.category}
                </p>
                <h3 className="relative mt-1.5 font-display text-2xl font-semibold tracking-tight">
                  {module.name}
                </h3>
                <p className="relative mt-2 min-h-[42px] text-sm leading-relaxed text-white/55">
                  {module.summary}
                </p>
                <ul className="relative mt-5 space-y-2.5">
                  {module.capabilities.map((capability) => (
                    <li key={capability} className="flex items-start gap-2.5 text-xs text-white/75">
                      <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#b8d7a2]" />
                      {capability}
                    </li>
                  ))}
                </ul>
                <p className="relative mt-5 border-t border-white/[0.08] pt-4 text-[11px] leading-relaxed text-white/40">
                  {module.boundary}
                </p>
                <Link
                  href={module.href}
                  className="relative mt-5 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-[#ffe2a8] transition group-hover:gap-3"
                >
                  Explore module <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>ClimateOS Africa · Building the intelligence layer for resilience.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
            <Link href="/security" className="transition hover:text-white">Security</Link>
            <Link href="/request-demo" className="transition hover:text-white">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
