import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimatePulseDashboardPage() {
  return (
    <ModuleSubpage
      moduleKey="climatepulse"
      title="Alert dashboard"
      subtitle="Records saved in your workspace, with location and issue time."
      endpoint="/climatepulse/alerts"
      columns={[
        { key: "severity", label: "Severity" },
        { key: "message", label: "Message" },
        { key: "county", label: "County" },
        { key: "issuedAt", label: "Issued", format: "date" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Workspace alert records, not an official warning feed"
      noticeBody="Alerts are records saved by an operator. An empty list does not mean that weather or hazard risk is absent."
    />
  );
}
