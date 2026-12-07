import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateShieldCropAdvisorPage() {
  return (
    <ModuleSubpage
      moduleKey="climateshield"
      title="Crop advisor"
      subtitle="Advisory records and their review status."
      endpoint="/climateshield/advisories"
      columns={[
        { key: "severity", label: "Severity" },
        { key: "message", label: "Advisory" },
        { key: "county", label: "County" },
        { key: "issuedAt", label: "Issued", format: "date" },
      ]}
      readOnly
      noticeMode="partial"
      noticeTitle="Rule-based guidance, farmer decides"
      noticeBody="Advisory records are rule-based unless a partner note says otherwise. They have not been validated as agronomic recommendations."
    />
  );
}
