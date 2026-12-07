import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateCarbonVerificationPage() {
  return (
    <ModuleSubpage
      moduleKey="climatecarbon"
      title="Measurement verification"
      subtitle="Measurements and their internal verification status."
      endpoint="/climatecarbon/measurements"
      columns={[
        { key: "metric", label: "Metric" },
        { key: "value", label: "Value", format: "number" },
        { key: "unit", label: "Unit" },
        { key: "verified", label: "Verified" },
        { key: "measuredAt", label: "Measured", format: "date" },
        { key: "projectId", label: "Project" },
      ]}
      readOnly
      noticeMode="partial"
      noticeTitle="Internal verification is not registry issuance"
      noticeBody="Verification here is a role-controlled record. It is not an independent third-party audit and does not by itself create a tradable credit."
    />
  );
}
