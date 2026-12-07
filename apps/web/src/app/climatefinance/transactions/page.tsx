import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateFinanceTransactionsPage() {
  return (
    <ModuleSubpage
      moduleKey="climatefinance"
      title="Transactions"
      subtitle="Credits and debits recorded against wallets."
      endpoint="/climatefinance/transactions"
      columns={[
        { key: "kind", label: "Kind" },
        { key: "amount", label: "Amount", format: "currency" },
        { key: "currency", label: "Currency" },
        { key: "reference", label: "Reference" },
        { key: "status", label: "Status" },
        { key: "createdAt", label: "Recorded", format: "date" },
      ]}
      fields={[
        { name: "walletId", label: "Wallet ID", required: true },
        { name: "amount", label: "Amount", type: "number", required: true },
        { name: "kind", label: "Kind", type: "select", options: ["credit","debit"], required: true },
        { name: "reference", label: "Reference" },
      ]}
      noticeMode="simulated"
      noticeTitle="Settlement is not connected"
      noticeBody="Transactions update the recorded wallet balance only. Provider settlement and reconciliation are not connected."
    />
  );
}
