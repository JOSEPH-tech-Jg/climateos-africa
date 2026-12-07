import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateFinanceInsurancePage() {
  return (
    <ModuleSubpage
      moduleKey="climatefinance"
      title="Insurance records"
      subtitle="Policy records and their partner status."
      endpoint="/climatefinance/policies"
      columns={[
        { key: "product", label: "Product" },
        { key: "premium", label: "Premium", format: "currency" },
        { key: "coverage", label: "Coverage", format: "currency" },
        { key: "status", label: "Status" },
        { key: "season", label: "Season" },
      ]}
      fields={[
        { name: "product", label: "Product", required: true },
        { name: "premium", label: "Premium", type: "number", required: true },
        { name: "coverage", label: "Coverage", type: "number", required: true },
        { name: "season", label: "Season" },
      ]}
      noticeMode="manual"
      noticeTitle="Partner products, recorded"
      noticeBody="Policies are records of partner products. Premiums, cover, claims and payouts are not automatically bound or settled by ClimateOS."
    />
  );
}
