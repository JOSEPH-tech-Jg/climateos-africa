import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateFinanceWalletPage() {
  return (
    <ModuleSubpage
      moduleKey="climatefinance"
      title="Wallets"
      subtitle="Recorded balances for farmers and groups."
      endpoint="/climatefinance/wallets"
      columns={[
        { key: "currency", label: "Currency" },
        { key: "balance", label: "Balance", format: "currency" },
        { key: "farmerId", label: "Farmer" },
        { key: "createdAt", label: "Opened", format: "date" },
      ]}
      fields={[
        { name: "currency", label: "Currency", required: true },
        { name: "balance", label: "Opening balance", type: "number", required: true },
      ]}
      noticeMode="simulated"
      noticeTitle="Ledger records, not a live payment account"
      noticeBody="Wallet balances are tenant records. When M-Pesa is not configured, no money moves and only the simulator is active."
    />
  );
}
