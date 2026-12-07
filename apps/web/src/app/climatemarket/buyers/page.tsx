import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateMarketBuyersPage() {
  return (
    <ModuleSubpage
      moduleKey="climatemarket"
      title="Buyers"
      subtitle="Buyers derived from order records."
      endpoint="/climatemarket/buyers"
      columns={[
        { key: "buyerName", label: "Buyer" },
        { key: "orders", label: "Orders", format: "number" },
        { key: "quantityKg", label: "Quantity (kg)", format: "number" },
        { key: "value", label: "Value", format: "currency" },
        { key: "currency", label: "Currency" },
        { key: "lastOrderAt", label: "Last order", format: "date" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Derived from orders, not verified counterparties"
      noticeBody="Buyer identity, creditworthiness and delivery history are not independently verified. Treat this as a record summary."
    />
  );
}
