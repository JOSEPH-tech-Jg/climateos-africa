import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateCarbonMarketPage() {
  return (
    <ModuleSubpage
      moduleKey="climatecarbon"
      title="Carbon market"
      subtitle="Credits visible to your role, with lifecycle status."
      endpoint="/climatecarbon/credits"
      columns={[
        { key: "projectId", label: "Project" },
        { key: "vintage", label: "Vintage", format: "number" },
        { key: "tonnes", label: "Tonnes", format: "number" },
        { key: "status", label: "Status" },
        { key: "priceUsd", label: "Price (USD)", format: "currency" },
        { key: "createdAt", label: "Created", format: "date" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Registered credits only for commercial buyers"
      noticeBody="Buyers see only registered, issued or retired credits. Registry details are manually recorded and have not been API-verified by ClimateOS."
    />
  );
}
