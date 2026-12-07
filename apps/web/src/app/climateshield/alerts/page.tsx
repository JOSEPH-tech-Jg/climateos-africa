import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateShieldAlertsPage() {
  return (
    <ModuleSubpage
      moduleKey="climateshield"
      title="Field alerts"
      subtitle="Alerts saved for farms and counties in your workspace."
      endpoint="/climatepulse/alerts"
      columns={[
        { key: "severity", label: "Severity" },
        { key: "message", label: "Message" },
        { key: "county", label: "County" },
        { key: "issuedAt", label: "Issued", format: "date" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Records, not official warnings"
      noticeBody="This list shows saved alerts only. It does not monitor hazards continuously and does not replace a public authority warning."
    />
  );
}
