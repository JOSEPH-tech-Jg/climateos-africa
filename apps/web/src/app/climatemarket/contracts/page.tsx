import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateMarketContractsPage() {
  return (
    <ModuleSubpage
      moduleKey="climatemarket"
      title="Contracts"
      subtitle="Recorded contract terms and order status."
      endpoint="/climatemarket/contracts"
      columns={[
        { key: "buyerName", label: "Buyer" },
        { key: "quantityKg", label: "Quantity (kg)", format: "number" },
        { key: "pricePerKg", label: "Price / kg", format: "currency" },
        { key: "currency", label: "Currency" },
        { key: "status", label: "Status" },
        { key: "createdAt", label: "Created", format: "date" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Recorded terms, not enforceable settlement"
      noticeBody="Signature, escrow, delivery verification and settlement are not connected. A contract record is not proof that delivery or payment occurred."
    />
  );
}
