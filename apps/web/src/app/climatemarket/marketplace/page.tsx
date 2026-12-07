import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateMarketMarketplacePage() {
  return (
    <ModuleSubpage
      moduleKey="climatemarket"
      title="Marketplace"
      subtitle="Seller listings in your workspace."
      endpoint="/climatemarket/listings"
      columns={[
        { key: "commodity", label: "Commodity" },
        { key: "quantityKg", label: "Quantity (kg)", format: "number" },
        { key: "pricePerKg", label: "Price / kg", format: "currency" },
        { key: "currency", label: "Currency" },
        { key: "county", label: "County" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "commodity", label: "Commodity", required: true },
        { name: "quantityKg", label: "Quantity (kg)", type: "number", required: true },
        { name: "pricePerKg", label: "Price / kg", type: "number", required: true },
        { name: "county", label: "County" },
      ]}
      noticeMode="manual"
      noticeTitle="Self-reported listings"
      noticeBody="Quantity, quality and ownership are not independently verified. A listing is not a completed sale and no buyer is guaranteed."
    />
  );
}
