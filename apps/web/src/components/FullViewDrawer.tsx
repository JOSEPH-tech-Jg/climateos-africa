"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useAuth } from "@/lib/auth";

const MODULES = [
  { name: "ClimatePulse", desc: "Sky, rain and risk", slug: "climatepulse" },
  { name: "ClimateShield", desc: "Plot and crop advice", slug: "climateshield" },
  { name: "ClimateLivestock", desc: "Herds and pasture", slug: "climatelivestock" },
  { name: "ClimateFinance", desc: "Loans and savings", slug: "climatefinance" },
  { name: "ClimateInsurance", desc: "Cover and claims", slug: "climateinsurance" },
  { name: "ClimateCarbon", desc: "Credits and restoration", slug: "climatecarbon" },
  { name: "ClimateMarket", desc: "Buyers and prices", slug: "climatemarket" },
  { name: "ClimateLogistics", desc: "Transport and cold chain", slug: "climatelogistics" },
  { name: "ClimateWater", desc: "Water points and levels", slug: "climatewater" },
  { name: "ClimateGov", desc: "County and national command", slug: "climategov" },
  { name: "ClimateCommunity", desc: "Cooperatives and learning", slug: "climatecommunity" },
  { name: "ClimateAI", desc: "AI assistant", slug: "climateai" },
];

export interface FullViewDrawerProps {
  open: boolean;
  onClose: () => void;
  onModuleSelect?: (name: string) => void;
}

export function FullViewDrawer({ open, onClose, onModuleSelect }: FullViewDrawerProps) {
  const { user, isOperator, logout } = useAuth();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="full-view-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="All modules"
    >
      <div className="drawer-header">
        <h2 className="drawer-title">All modules</h2>
        <button
          type="button"
          onClick={onClose}
          className="grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/10"
          aria-label="Close"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="module-list">
        {MODULES.map((m) => (
          <a
            key={m.slug}
            href={`/${m.slug}`}
            className="module-item"
            onClick={() => onModuleSelect?.(m.name)}
          >
            <span className="icon" aria-hidden="true">
              {m.name.replace(/^Climate/, "").charAt(0)}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="name">{m.name}</span>
              <span className="truncate text-xs text-white/60">{m.desc}</span>
            </span>
          </a>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-5 py-4">
        <p className="m-0 text-xs text-white/60">
          {user ? `Signed in as ${user.fullName || user.email}.` : "Demo accounts are on the sign-in page."}
        </p>
        <div className="flex flex-wrap gap-2">
          <a href="/status" className="pill-btn">
            Capability status
          </a>
          {isOperator && (
            <a href="/admin" className="pill-btn">
              Admin console
            </a>
          )}
          {user ? (
            <button
              type="button"
              className="pill-btn"
              onClick={() => {
                void logout().then(() => {
                  window.location.href = "/";
                });
              }}
            >
              Sign out
            </button>
          ) : (
            <a href="/login" className="pill-btn primary">
              Sign in
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

const PETALS = [
  { id: "sky", label: "Sky", icon: "☁", moment: "now" },
  { id: "farm", label: "Farm", icon: "🌾", moment: "rain" },
  { id: "money", label: "Money", icon: "💰", moment: "harvest" },
  { id: "cover", label: "Cover", icon: "🛡", moment: "next" },
] as const;

export function PetalNav({
  onSelect,
}: {
  onSelect: (section: string, moment: "now" | "rain" | "harvest" | "next") => void;
}) {
  const positions = ["north", "east", "south", "west"] as const;
  return (
    <div className="petal-nav" aria-label="Quick sections">
      {PETALS.map((p, i) => (
        <button
          key={p.id}
          type="button"
          className={`petal ${positions[i]}`}
          onClick={() => onSelect(p.id, p.moment)}
          aria-label={`${p.label} section`}
        >
          <span aria-hidden="true" className="text-xl leading-none">
            {p.icon}
          </span>
          <span className="petal-label">{p.label}</span>
        </button>
      ))}
    </div>
  );
}
