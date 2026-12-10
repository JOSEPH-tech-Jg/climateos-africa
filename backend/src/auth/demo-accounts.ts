/**
 * Server-side demo account directory.
 *
 * These passwords only exist in the seeded sandbox tenant. The API serves this
 * list only when `DEMO_MODE=true` (and, in production, only when
 * `ALLOW_DEMO_SEED=true`). A pilot deployment leaves both unset, so the web
 * bundle and API never expose demo credentials to real users.
 */

export interface DemoAccount {
  id: string;
  label: string;
  role: string;
  email: string;
  password: string;
  summary: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: "farmer",
    label: "Farmer",
    role: "farmer",
    email: "farmer@climateos.africa",
    password: "DemoFarmer2026!",
    summary: "Weather, crop advice, finance and buyers",
  },
  {
    id: "admin",
    label: "Admin",
    role: "admin",
    email: "admin@climateos.africa",
    password: "AdminDemo2026!",
    summary: "Tenant summary, audit trail and CSV export",
  },
  {
    id: "county",
    label: "County",
    role: "government",
    email: "county@climateos.africa",
    password: "CountyDemo2026!",
    summary: "County climate score, maps and alerts",
  },
  {
    id: "ngo",
    label: "NGO",
    role: "ngo",
    email: "ngo@climateos.africa",
    password: "NgoDemo2026!",
    summary: "Cooperatives, community programmes and learning",
  },
  {
    id: "lender",
    label: "Lender",
    role: "lender",
    email: "lender@climateos.africa",
    password: "LenderDemo2026!",
    summary: "Loans, credit scores and portfolio records",
  },
  {
    id: "insurer",
    label: "Insurer",
    role: "insurer",
    email: "insurer@climateos.africa",
    password: "InsurerDemo2026!",
    summary: "Policies, claims and weather triggers",
  },
  {
    id: "carbon",
    label: "Carbon buyer",
    role: "carbon_buyer",
    email: "carbon@climateos.africa",
    password: "CarbonDemo2026!",
    summary: "Projects, credits and verification status",
  },
  {
    id: "agri",
    label: "Agribusiness",
    role: "agribusiness",
    email: "agri@climateos.africa",
    password: "AgriDemo2026!",
    summary: "Marketplace, pricing, contracts and logistics",
  },
  {
    id: "verifier",
    label: "Carbon verifier",
    role: "verifier",
    email: "verifier@climateos.africa",
    password: "VerifierDemo2026!",
    summary: "Verification queue, forest registry and evidence",
  },
];
