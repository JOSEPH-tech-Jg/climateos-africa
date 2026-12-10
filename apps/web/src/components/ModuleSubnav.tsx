"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MODULE_NAV: Record<string, Array<{ href: string; label: string }>> = {
  climatepulse: [
    { href: "/climatepulse", label: "Overview" },
    { href: "/climatepulse/dashboard", label: "Dashboard" },
    { href: "/climatepulse/forecast", label: "Forecast" },
    { href: "/climatepulse/maps", label: "Maps" },
    { href: "/climatepulse/reports", label: "Reports" },
  ],
  climateshield: [
    { href: "/climateshield", label: "Overview" },
    { href: "/climateshield/dashboard", label: "Dashboard" },
    { href: "/climateshield/farm-management", label: "Farm management" },
    { href: "/climateshield/field-mapper", label: "Field mapper" },
    { href: "/climateshield/crop-advisor", label: "Crop advisor" },
    { href: "/climateshield/alerts", label: "Alerts" },
    { href: "/climateshield/farmer-profile", label: "Farmer profile" },
  ],
  climatefinance: [
    { href: "/climatefinance", label: "Overview" },
    { href: "/climatefinance/loans", label: "Loans" },
    { href: "/climatefinance/insurance", label: "Insurance" },
    { href: "/climatefinance/claims", label: "Claims" },
    { href: "/climatefinance/credit-score", label: "Credit score" },
    { href: "/climatefinance/wallet", label: "Wallet" },
    { href: "/climatefinance/transactions", label: "Transactions" },
  ],
  climatecarbon: [
    { href: "/climatecarbon", label: "Overview" },
    { href: "/climatecarbon/forest-registry", label: "Forest registry" },
    { href: "/climatecarbon/carbon-market", label: "Carbon market" },
    { href: "/climatecarbon/carbon-projects", label: "Carbon projects" },
    { href: "/climatecarbon/verification", label: "Verification" },
    { href: "/climatecarbon/revenue", label: "Revenue" },
  ],
  climatemarket: [
    { href: "/climatemarket", label: "Overview" },
    { href: "/climatemarket/marketplace", label: "Marketplace" },
    { href: "/climatemarket/buyers", label: "Buyers" },
    { href: "/climatemarket/pricing", label: "Pricing" },
    { href: "/climatemarket/contracts", label: "Contracts" },
    { href: "/climatemarket/logistics", label: "Logistics" },
  ],
};

export function ModuleSubnav({ moduleKey }: { moduleKey: string }) {
  const pathname = usePathname();
  const items = MODULE_NAV[moduleKey];
  if (!items) return null;

  return (
    <nav
      aria-label={`${moduleKey.replace(/^climate/i, "")} sections`}
      className="mb-5 flex flex-wrap gap-2"
    >
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-full border px-3 text-xs font-semibold transition ${
              active
                ? "border-[#FFE2A8]/60 bg-[#FFE2A8]/15 text-[#FFE2A8]"
                : "border-white/15 bg-white/[0.04] text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
