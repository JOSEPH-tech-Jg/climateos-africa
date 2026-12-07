import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateFinanceLoansPage() {
  return (
    <ModuleSubpage
      moduleKey="climatefinance"
      title="Loan records"
      subtitle="Applications and partner decision status."
      endpoint="/climatefinance/loans"
      columns={[
        { key: "principal", label: "Principal", format: "currency" },
        { key: "currency", label: "Currency" },
        { key: "purpose", label: "Purpose" },
        { key: "status", label: "Status" },
        { key: "termMonths", label: "Term (months)", format: "number" },
        { key: "interestRate", label: "Rate", format: "number" },
      ]}
      fields={[
        { name: "principal", label: "Principal", type: "number", required: true },
        { name: "purpose", label: "Purpose", required: true },
        { name: "termMonths", label: "Term (months)", type: "number" },
      ]}
      noticeMode="manual"
      noticeTitle="Workflow records, not a lending decision"
      noticeBody="ClimateOS records applications and partner decisions. It does not underwrite, approve or disburse a loan, and no payment is guaranteed."
    />
  );
}
