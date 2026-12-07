/**
 * Generates the module sub-pages from a small declarative catalogue.
 *
 * Run: node scripts/materialize-subpages.mjs
 *
 * Each page is a thin, client-safe wrapper around ModuleSubpage, which reads
 * live tenant records and shows the data-mode notice. Keeping the catalogue
 * here makes it easy to add a section without hand-copying the shell.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ROOT = process.cwd();
const APP = join(ROOT, "apps", "web", "src", "app");

const pages = [
  {
    module: "climatepulse",
    slug: "dashboard",
    component: "ClimatePulseDashboardPage",
    title: "Alert dashboard",
    subtitle: "Records saved in your workspace, with location and issue time.",
    endpoint: "/climatepulse/alerts",
    columns: [
      { key: "severity", label: "Severity" },
      { key: "message", label: "Message" },
      { key: "county", label: "County" },
      { key: "issuedAt", label: "Issued", format: "date" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Workspace alert records, not an official warning feed",
    noticeBody:
      "Alerts are records saved by an operator. An empty list does not mean that weather or hazard risk is absent.",
  },
  {
    module: "climatepulse",
    slug: "forecast",
    component: "ClimatePulseForecastPage",
    title: "Forecast and prediction records",
    subtitle: "Screening outputs with model, label and confidence.",
    endpoint: "/climatepulse/predictions",
    columns: [
      { key: "model", label: "Model" },
      { key: "label", label: "Label" },
      { key: "score", label: "Score", format: "number" },
      { key: "confidence", label: "Confidence", format: "number" },
      { key: "horizonDays", label: "Horizon (days)", format: "number" },
      { key: "generatedAt", label: "Generated", format: "date" },
    ],
    readOnly: true,
    noticeMode: "partial",
    noticeTitle: "Screening records, not validated forecasts",
    noticeBody:
      "These records are rule-based screening outputs. The live weather forecast is on the ClimatePulse overview and each response carries its source and timestamp.",
  },
  {
    module: "climatepulse",
    slug: "maps",
    component: "ClimatePulseMapsPage",
    title: "Farm locations",
    subtitle: "Coordinates stored on farm records in this tenant.",
    endpoint: "/climateshield/farms",
    columns: [
      { key: "name", label: "Farm" },
      { key: "county", label: "County" },
      { key: "lat", label: "Latitude", format: "number" },
      { key: "lng", label: "Longitude", format: "number" },
      { key: "areaHa", label: "Area (ha)", format: "number" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "A location register, not a live map layer",
    noticeBody:
      "This page lists recorded coordinates. PostGIS rendering, field boundaries and satellite basemaps are not connected in this environment.",
  },
  {
    module: "climatepulse",
    slug: "reports",
    component: "ClimatePulseReportsPage",
    title: "Observation records",
    subtitle: "Measurements entered or imported into the workspace.",
    endpoint: "/climatepulse/observations",
    columns: [
      { key: "variable", label: "Variable" },
      { key: "value", label: "Value", format: "number" },
      { key: "unit", label: "Unit" },
      { key: "county", label: "County" },
      { key: "source", label: "Source" },
      { key: "observedAt", label: "Observed", format: "date" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Tenant records, not an official station network",
    noticeBody:
      "Observation rows are only as reliable as their source. Check the source column before treating a value as measured fact.",
  },
  {
    module: "climateshield",
    slug: "dashboard",
    component: "ClimateShieldDashboardPage",
    title: "Farm dashboard",
    subtitle: "The live farm records behind the module overview.",
    endpoint: "/climateshield/farms",
    columns: [
      { key: "name", label: "Farm" },
      { key: "county", label: "County" },
      { key: "areaHa", label: "Area (ha)", format: "number" },
      { key: "createdAt", label: "Added", format: "date" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Farm records are tenant-entered",
    noticeBody:
      "Summary cards on the module overview are illustrative. This table is the live record set for your tenant.",
  },
  {
    module: "climateshield",
    slug: "farm-management",
    component: "ClimateShieldFarmManagementPage",
    title: "Farm management",
    subtitle: "Register and review farms in your tenant.",
    endpoint: "/climateshield/farms",
    columns: [
      { key: "name", label: "Farm" },
      { key: "county", label: "County" },
      { key: "areaHa", label: "Area (ha)", format: "number" },
      { key: "farmerId", label: "Farmer" },
      { key: "createdAt", label: "Added", format: "date" },
    ],
    fields: [
      { name: "name", label: "Farm name", required: true },
      { name: "county", label: "County", required: true },
      { name: "areaHa", label: "Area (ha)", type: "number", required: true },
      { name: "lat", label: "Latitude", type: "number" },
      { name: "lng", label: "Longitude", type: "number" },
    ],
    noticeMode: "manual",
    noticeTitle: "Registration writes a tenant-scoped record",
    noticeBody:
      "Boundary mapping, land-title checks and identity verification are not connected. A farm record is not proof of land ownership.",
  },
  {
    module: "climateshield",
    slug: "field-mapper",
    component: "ClimateShieldFieldMapperPage",
    title: "Field mapper",
    subtitle: "Crop and area attributes for fields in this tenant.",
    endpoint: "/climateshield/fields",
    columns: [
      { key: "name", label: "Field" },
      { key: "crop", label: "Crop" },
      { key: "areaHa", label: "Area (ha)", format: "number" },
      { key: "soilType", label: "Soil" },
      { key: "plantingWindow", label: "Planting window" },
    ],
    fields: [
      { name: "name", label: "Field name", required: true },
      { name: "crop", label: "Crop", required: true },
      { name: "areaHa", label: "Area (ha)", type: "number", required: true },
      { name: "soilType", label: "Soil type" },
    ],
    noticeMode: "manual",
    noticeTitle: "Field attributes, not surveyed polygons",
    noticeBody:
      "Fields store crop and area attributes. GPS polygon capture, geometry validation and satellite boundary detection are not yet connected.",
  },
  {
    module: "climateshield",
    slug: "crop-advisor",
    component: "ClimateShieldCropAdvisorPage",
    title: "Crop advisor",
    subtitle: "Advisory records and their review status.",
    endpoint: "/climateshield/advisories",
    columns: [
      { key: "severity", label: "Severity" },
      { key: "message", label: "Advisory" },
      { key: "county", label: "County" },
      { key: "issuedAt", label: "Issued", format: "date" },
    ],
    readOnly: true,
    noticeMode: "partial",
    noticeTitle: "Rule-based guidance, farmer decides",
    noticeBody:
      "Advisory records are rule-based unless a partner note says otherwise. They have not been validated as agronomic recommendations.",
  },
  {
    module: "climateshield",
    slug: "alerts",
    component: "ClimateShieldAlertsPage",
    title: "Field alerts",
    subtitle: "Alerts saved for farms and counties in your workspace.",
    endpoint: "/climatepulse/alerts",
    columns: [
      { key: "severity", label: "Severity" },
      { key: "message", label: "Message" },
      { key: "county", label: "County" },
      { key: "issuedAt", label: "Issued", format: "date" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Records, not official warnings",
    noticeBody:
      "This list shows saved alerts only. It does not monitor hazards continuously and does not replace a public authority warning.",
  },
  {
    module: "climateshield",
    slug: "farmer-profile",
    component: "ClimateShieldFarmerProfilePage",
    title: "Farmer profiles",
    subtitle: "Farmer records available to roles that need them.",
    endpoint: "/climateshield/farmers",
    columns: [
      { key: "name", label: "Farmer" },
      { key: "phone", label: "Phone" },
      { key: "county", label: "County" },
      { key: "hectares", label: "Hectares", format: "number" },
      { key: "primaryCrop", label: "Primary crop" },
      { key: "creditScore", label: "Recorded score", format: "number" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Sensitive farmer identifiers",
    noticeBody:
      "Phone and profile data are visible only to roles with a legitimate need. Phone, national ID and business-registry verification are not connected.",
  },
  {
    module: "climatefinance",
    slug: "loans",
    component: "ClimateFinanceLoansPage",
    title: "Loan records",
    subtitle: "Applications and partner decision status.",
    endpoint: "/climatefinance/loans",
    columns: [
      { key: "principal", label: "Principal", format: "currency" },
      { key: "currency", label: "Currency" },
      { key: "purpose", label: "Purpose" },
      { key: "status", label: "Status" },
      { key: "termMonths", label: "Term (months)", format: "number" },
      { key: "interestRate", label: "Rate", format: "number" },
    ],
    fields: [
      { name: "principal", label: "Principal", type: "number", required: true },
      { name: "purpose", label: "Purpose", required: true },
      { name: "termMonths", label: "Term (months)", type: "number" },
    ],
    noticeMode: "manual",
    noticeTitle: "Workflow records, not a lending decision",
    noticeBody:
      "ClimateOS records applications and partner decisions. It does not underwrite, approve or disburse a loan, and no payment is guaranteed.",
  },
  {
    module: "climatefinance",
    slug: "insurance",
    component: "ClimateFinanceInsurancePage",
    title: "Insurance records",
    subtitle: "Policy records and their partner status.",
    endpoint: "/climatefinance/policies",
    columns: [
      { key: "product", label: "Product" },
      { key: "premium", label: "Premium", format: "currency" },
      { key: "coverage", label: "Coverage", format: "currency" },
      { key: "status", label: "Status" },
      { key: "season", label: "Season" },
    ],
    fields: [
      { name: "product", label: "Product", required: true },
      { name: "premium", label: "Premium", type: "number", required: true },
      { name: "coverage", label: "Coverage", type: "number", required: true },
      { name: "season", label: "Season" },
    ],
    noticeMode: "manual",
    noticeTitle: "Partner products, recorded",
    noticeBody:
      "Policies are records of partner products. Premiums, cover, claims and payouts are not automatically bound or settled by ClimateOS.",
  },
  {
    module: "climatefinance",
    slug: "credit-score",
    component: "ClimateFinanceCreditScorePage",
    title: "Indicative credit indicator",
    subtitle: "Stored profile factors with an explicit decision boundary.",
    endpoint: "/climatefinance/credit-score",
    report: true,
    noticeMode: "partial",
    noticeTitle: "Not a lender decision",
    noticeBody:
      "This indicator summarises stored profile records. It has not been fairness-tested and must not be used to deny credit without human review and applicable consent.",
  },
  {
    module: "climatefinance",
    slug: "wallet",
    component: "ClimateFinanceWalletPage",
    title: "Wallets",
    subtitle: "Recorded balances for farmers and groups.",
    endpoint: "/climatefinance/wallets",
    columns: [
      { key: "currency", label: "Currency" },
      { key: "balance", label: "Balance", format: "currency" },
      { key: "farmerId", label: "Farmer" },
      { key: "createdAt", label: "Opened", format: "date" },
    ],
    fields: [
      { name: "currency", label: "Currency", required: true },
      { name: "balance", label: "Opening balance", type: "number", required: true },
    ],
    noticeMode: "simulated",
    noticeTitle: "Ledger records, not a live payment account",
    noticeBody:
      "Wallet balances are tenant records. When M-Pesa is not configured, no money moves and only the simulator is active.",
  },
  {
    module: "climatefinance",
    slug: "transactions",
    component: "ClimateFinanceTransactionsPage",
    title: "Transactions",
    subtitle: "Credits and debits recorded against wallets.",
    endpoint: "/climatefinance/transactions",
    columns: [
      { key: "kind", label: "Kind" },
      { key: "amount", label: "Amount", format: "currency" },
      { key: "currency", label: "Currency" },
      { key: "reference", label: "Reference" },
      { key: "status", label: "Status" },
      { key: "createdAt", label: "Recorded", format: "date" },
    ],
    fields: [
      { name: "walletId", label: "Wallet ID", required: true },
      { name: "amount", label: "Amount", type: "number", required: true },
      {
        name: "kind",
        label: "Kind",
        type: "select",
        options: ["credit", "debit"],
        required: true,
      },
      { name: "reference", label: "Reference" },
    ],
    noticeMode: "simulated",
    noticeTitle: "Settlement is not connected",
    noticeBody:
      "Transactions update the recorded wallet balance only. Provider settlement and reconciliation are not connected.",
  },
  {
    module: "climatecarbon",
    slug: "forest-registry",
    component: "ClimateCarbonForestRegistryPage",
    title: "Forest registry",
    subtitle: "Tree records, location and recorded carbon estimate.",
    endpoint: "/climatecarbon/trees",
    columns: [
      { key: "species", label: "Species" },
      { key: "lat", label: "Latitude", format: "number" },
      { key: "lng", label: "Longitude", format: "number" },
      { key: "health", label: "Health" },
      { key: "carbonTco2e", label: "tCO2e", format: "number" },
      { key: "plantedOn", label: "Planted", format: "date" },
    ],
    fields: [
      { name: "species", label: "Species", required: true },
      { name: "lat", label: "Latitude", type: "number" },
      { name: "lng", label: "Longitude", type: "number" },
      {
        name: "health",
        label: "Health",
        type: "select",
        options: ["good", "watch", "poor"],
      },
    ],
    noticeMode: "manual",
    noticeTitle: "Self-reported or operator-entered records",
    noticeBody:
      "Tree records are not proof of survival or ownership. Remote sensing, survival audits and land-title checks are not connected.",
  },
  {
    module: "climatecarbon",
    slug: "carbon-market",
    component: "ClimateCarbonMarketPage",
    title: "Carbon market",
    subtitle: "Credits visible to your role, with lifecycle status.",
    endpoint: "/climatecarbon/credits",
    columns: [
      { key: "projectId", label: "Project" },
      { key: "vintage", label: "Vintage", format: "number" },
      { key: "tonnes", label: "Tonnes", format: "number" },
      { key: "status", label: "Status" },
      { key: "priceUsd", label: "Price (USD)", format: "currency" },
      { key: "createdAt", label: "Created", format: "date" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Registered credits only for commercial buyers",
    noticeBody:
      "Buyers see only registered, issued or retired credits. Registry details are manually recorded and have not been API-verified by ClimateOS.",
  },
  {
    module: "climatecarbon",
    slug: "carbon-projects",
    component: "ClimateCarbonProjectsPage",
    title: "Carbon projects",
    subtitle: "Project design records and methodology.",
    endpoint: "/climatecarbon/projects",
    columns: [
      { key: "name", label: "Project" },
      { key: "county", label: "County" },
      { key: "methodology", label: "Methodology" },
      { key: "status", label: "Status" },
      { key: "areaHa", label: "Area (ha)", format: "number" },
    ],
    fields: [
      { name: "name", label: "Project name", required: true },
      { name: "county", label: "County", required: true },
      { name: "methodology", label: "Methodology" },
      { name: "areaHa", label: "Area (ha)", type: "number" },
    ],
    noticeMode: "manual",
    noticeTitle: "Project design, not certified issuance",
    noticeBody:
      "Project records describe intent and boundaries. Method approval, additionality and independent validation are external processes.",
  },
  {
    module: "climatecarbon",
    slug: "verification",
    component: "ClimateCarbonVerificationPage",
    title: "Measurement verification",
    subtitle: "Measurements and their internal verification status.",
    endpoint: "/climatecarbon/measurements",
    columns: [
      { key: "metric", label: "Metric" },
      { key: "value", label: "Value", format: "number" },
      { key: "unit", label: "Unit" },
      { key: "verified", label: "Verified" },
      { key: "measuredAt", label: "Measured", format: "date" },
      { key: "projectId", label: "Project" },
    ],
    readOnly: true,
    noticeMode: "partial",
    noticeTitle: "Internal verification is not registry issuance",
    noticeBody:
      "Verification here is a role-controlled record. It is not an independent third-party audit and does not by itself create a tradable credit.",
  },
  {
    module: "climatecarbon",
    slug: "revenue",
    component: "ClimateCarbonRevenuePage",
    title: "Carbon revenue",
    subtitle: "Estimated value from recorded credit terms.",
    endpoint: "/climatecarbon/revenue",
    report: true,
    noticeMode: "manual",
    noticeTitle: "Estimates, not settled payouts",
    noticeBody:
      "Revenue is estimated from recorded credit terms. No registry or buyer settlement account is connected, so no payout is guaranteed.",
  },
  {
    module: "climatemarket",
    slug: "marketplace",
    component: "ClimateMarketMarketplacePage",
    title: "Marketplace",
    subtitle: "Seller listings in your workspace.",
    endpoint: "/climatemarket/listings",
    columns: [
      { key: "commodity", label: "Commodity" },
      { key: "quantityKg", label: "Quantity (kg)", format: "number" },
      { key: "pricePerKg", label: "Price / kg", format: "currency" },
      { key: "currency", label: "Currency" },
      { key: "county", label: "County" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "commodity", label: "Commodity", required: true },
      { name: "quantityKg", label: "Quantity (kg)", type: "number", required: true },
      { name: "pricePerKg", label: "Price / kg", type: "number", required: true },
      { name: "county", label: "County" },
    ],
    noticeMode: "manual",
    noticeTitle: "Self-reported listings",
    noticeBody:
      "Quantity, quality and ownership are not independently verified. A listing is not a completed sale and no buyer is guaranteed.",
  },
  {
    module: "climatemarket",
    slug: "buyers",
    component: "ClimateMarketBuyersPage",
    title: "Buyers",
    subtitle: "Buyers derived from order records.",
    endpoint: "/climatemarket/buyers",
    columns: [
      { key: "buyerName", label: "Buyer" },
      { key: "orders", label: "Orders", format: "number" },
      { key: "quantityKg", label: "Quantity (kg)", format: "number" },
      { key: "value", label: "Value", format: "currency" },
      { key: "currency", label: "Currency" },
      { key: "lastOrderAt", label: "Last order", format: "date" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Derived from orders, not verified counterparties",
    noticeBody:
      "Buyer identity, creditworthiness and delivery history are not independently verified. Treat this as a record summary.",
  },
  {
    module: "climatemarket",
    slug: "pricing",
    component: "ClimateMarketPricingPage",
    title: "Pricing",
    subtitle: "Asking-price ranges from open listings.",
    endpoint: "/climatemarket/pricing",
    columns: [
      { key: "commodity", label: "Commodity" },
      { key: "currency", label: "Currency" },
      { key: "sampleSize", label: "Listings", format: "number" },
      { key: "min", label: "Min", format: "currency" },
      { key: "max", label: "Max", format: "currency" },
      { key: "average", label: "Average", format: "currency" },
      { key: "median", label: "Median", format: "currency" },
      { key: "listedQuantityKg", label: "Listed kg", format: "number" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Asking prices, not transaction prices",
    noticeBody:
      "These figures come from seller listings. They are not completed transaction prices and no price forecast is implied.",
  },
  {
    module: "climatemarket",
    slug: "contracts",
    component: "ClimateMarketContractsPage",
    title: "Contracts",
    subtitle: "Recorded contract terms and order status.",
    endpoint: "/climatemarket/contracts",
    columns: [
      { key: "buyerName", label: "Buyer" },
      { key: "quantityKg", label: "Quantity (kg)", format: "number" },
      { key: "pricePerKg", label: "Price / kg", format: "currency" },
      { key: "currency", label: "Currency" },
      { key: "status", label: "Status" },
      { key: "createdAt", label: "Created", format: "date" },
    ],
    readOnly: true,
    noticeMode: "manual",
    noticeTitle: "Recorded terms, not enforceable settlement",
    noticeBody:
      "Signature, escrow, delivery verification and settlement are not connected. A contract record is not proof that delivery or payment occurred.",
  },
  {
    module: "climatemarket",
    slug: "logistics",
    component: "ClimateMarketLogisticsPage",
    title: "Logistics",
    subtitle: "Truck bookings and delivery requests.",
    endpoint: "/climatelogistics/truck-bookings",
    columns: [
      { key: "pickup", label: "Pickup" },
      { key: "dropoff", label: "Drop-off" },
      { key: "tonnes", label: "Tonnes", format: "number" },
      { key: "scheduledFor", label: "Scheduled", format: "date" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "pickup", label: "Pickup", required: true },
      { name: "dropoff", label: "Drop-off", required: true },
      { name: "tonnes", label: "Tonnes", type: "number", required: true },
    ],
    noticeMode: "manual",
    noticeTitle: "Requests, not confirmed capacity",
    noticeBody:
      "Bookings are requests. Vehicle availability, tracking and delivery confirmation are not guaranteed by ClimateOS.",
  },
];

function render(page) {
  const props = [];
  props.push(`      moduleKey="${page.module}"`);
  props.push(`      title=${JSON.stringify(page.title)}`);
  if (page.subtitle) props.push(`      subtitle=${JSON.stringify(page.subtitle)}`);
  props.push(`      endpoint=${JSON.stringify(page.endpoint)}`);

  if (page.report) {
    props.push("      report");
  } else {
    const columns = page.columns
      .map((column) => {
        const parts = [`key: ${JSON.stringify(column.key)}`, `label: ${JSON.stringify(column.label)}`];
        if (column.format) parts.push(`format: ${JSON.stringify(column.format)}`);
        return `        { ${parts.join(", ")} },`;
      })
      .join("\n");
    props.push(`      columns={[\n${columns}\n      ]}`);
    if (page.fields?.length) {
      const fields = page.fields
        .map((field) => {
          const parts = [
            `name: ${JSON.stringify(field.name)}`,
            `label: ${JSON.stringify(field.label)}`,
          ];
          if (field.type) parts.push(`type: ${JSON.stringify(field.type)}`);
          if (field.options) parts.push(`options: ${JSON.stringify(field.options)}`);
          if (field.required) parts.push("required: true");
          return `        { ${parts.join(", ")} },`;
        })
        .join("\n");
      props.push(`      fields={[\n${fields}\n      ]}`);
    }
    if (page.readOnly) props.push("      readOnly");
  }

  props.push(`      noticeMode=${JSON.stringify(page.noticeMode)}`);
  props.push(`      noticeTitle=${JSON.stringify(page.noticeTitle)}`);
  props.push(`      noticeBody=${JSON.stringify(page.noticeBody)}`);

  return `import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ${page.component}() {
  return (
    <ModuleSubpage
${props.join("\n")}
    />
  );
}
`;
}

for (const page of pages) {
  const directory = join(APP, page.module, page.slug);
  mkdirSync(directory, { recursive: true });
  const file = join(directory, "page.tsx");
  writeFileSync(file, render(page), "utf8");
  console.log(`wrote ${file.replace(ROOT + "\\", "")}`);
}

console.log(`\nGenerated ${pages.length} module sub-pages.`);
