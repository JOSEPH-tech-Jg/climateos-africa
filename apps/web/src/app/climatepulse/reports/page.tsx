import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimatePulseReportsPage() {
  return (
    <ModuleSubpage
      moduleKey="climatepulse"
      title="Observation records"
      subtitle="Measurements entered or imported into the workspace."
      endpoint="/climatepulse/observations"
      columns={[
        { key: "variable", label: "Variable" },
        { key: "value", label: "Value", format: "number" },
        { key: "unit", label: "Unit" },
        { key: "county", label: "County" },
        { key: "source", label: "Source" },
        { key: "observedAt", label: "Observed", format: "date" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Tenant records, not an official station network"
      noticeBody="Observation rows are only as reliable as their source. Check the source column before treating a value as measured fact."
    />
  );
}
