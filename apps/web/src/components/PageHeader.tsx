import Link from "next/link";
import { ChevronDown, ShieldCheck } from "lucide-react";

const MODULES = [
  { name: "ClimatePulse", href: "/climatepulse" },
  { name: "ClimateShield", href: "/climateshield" },
  { name: "ClimateLivestock", href: "/climatelivestock" },
  { name: "ClimateFinance", href: "/climatefinance" },
  { name: "ClimateInsurance", href: "/climateinsurance" },
  { name: "ClimateCarbon", href: "/climatecarbon" },
  { name: "ClimateMarket", href: "/climatemarket" },
  { name: "ClimateLogistics", href: "/climatelogistics" },
  { name: "ClimateWater", href: "/climatewater" },
  { name: "ClimateGov", href: "/climategov" },
  { name: "ClimateCommunity", href: "/climatecommunity" },
  { name: "ClimateAI", href: "/climateai" },
  { name: "Vision alignment", href: "/vision" },
];

/**
 * Fixed top bar for pages that are not part of a live scene (status, admin,
 * module sub-pages). Keeps a home link and an always-available module menu so
 * nobody has to use the browser back button to escape.
 */
export function PageHeader({ section }: { section?: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0E081C]/75 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-scene items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
        <a
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2 text-white"
          aria-label="ClimateOS Africa home"
        >
          <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#FFE2A8] text-sm font-bold text-[#1B1030]">
            C
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFE2A8]">
              ClimateOS · Africa
            </span>
            {section && (
              <span className="truncate text-[11px] text-white/65">{section}</span>
            )}
          </span>
        </a>

        <nav className="flex flex-none items-center gap-1" aria-label="Site">
          <Link
            href="/status"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 text-xs font-semibold text-white/85 hover:bg-white/15 sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Status
          </Link>
          <Link
            href="/login"
            className="inline-flex min-h-[40px] items-center rounded-full border border-white/20 bg-white/[0.06] px-3 text-xs font-semibold text-white/85 hover:bg-white/15"
          >
            Sign in
          </Link>
          <details className="relative">
            <summary className="inline-flex min-h-[40px] cursor-pointer list-none items-center gap-1.5 rounded-full border border-[#FFE2A8]/40 bg-[#FFE2A8]/15 px-3 text-xs font-semibold text-[#FFE2A8] hover:bg-[#FFE2A8]/25">
              Modules
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 w-[min(92vw,22rem)] rounded-2xl border border-white/15 bg-[#0E081C]/98 p-2 shadow-2xl backdrop-blur-md">
              <div className="grid grid-cols-2 gap-1">
                {MODULES.map((module) => (
                  <Link
                    key={module.href}
                    href={module.href}
                    className="flex min-h-[40px] items-center rounded-xl px-2.5 py-2 text-xs font-semibold text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    {module.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/status"
                className="mt-1 flex items-center gap-2 rounded-xl border border-white/10 px-2.5 py-2 text-xs font-semibold text-white/70 hover:bg-white/10 sm:hidden"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Capability status
              </Link>
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
