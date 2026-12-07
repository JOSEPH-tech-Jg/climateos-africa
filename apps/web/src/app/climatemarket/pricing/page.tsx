import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateMarketPricingPage() {
  return (
    <ModuleSubpage
      moduleKey="climatemarket"
      title="Pricing"
      subtitle="Asking-price ranges from open listings."
      endpoint="/climatemarket/pricing"
      columns={[
        { key: "commodity", label: "Commodity" },
        { key: "currency", label: "Currency" },
        { key: "sampleSize", label: "Listings", format: "number" },
        { key: "min", label: "Min", format: "currency" },
        { key: "max", label: "Max", format: "currency" },
        { key: "average", label: "Average", format: "currency" },
        { key: "median", label: "Median", format: "currency" },
        { key: "listedQuantityKg", label: "Listed kg", format: "number" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Asking prices, not transaction prices"
      noticeBody="These figures come from seller listings. They are not completed transaction prices and no price forecast is implied."
    />
  );
}
