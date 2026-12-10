import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateFinanceClaimsPage() {
  return (
    <ModuleSubpage
      moduleKey="climatefinance"
      title="Insurance claims"
      subtitle="Claim records and their recorded decision status."
      endpoint="/climatefinance/claims"
      columns={[
        { key: "amount", label: "Amount", format: "currency" },
        { key: "currency", label: "Currency" },
        { key: "status", label: "Status" },
        { key: "reason", label: "Reason" },
        { key: "decidedAt", label: "Decided", format: "date" },
      ]}
      fields={[
        { name: "amount", label: "Amount", type: "number", required: true },
        { name: "reason", label: "Reason", required: true },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["submitted", "under_review", "approved", "paid", "declined"],
        },
      ]}
      noticeMode="manual"
      noticeTitle="Claims are records, not settlements"
      noticeBody="A claim status here records what the partner reported. ClimateOS does not inspect the loss, approve cover, or move money unless a provider integration is explicitly configured."
    />
  );
}
