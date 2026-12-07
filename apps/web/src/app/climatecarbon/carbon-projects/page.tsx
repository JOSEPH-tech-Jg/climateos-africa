import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateCarbonProjectsPage() {
  return (
    <ModuleSubpage
      moduleKey="climatecarbon"
      title="Carbon projects"
      subtitle="Project design records and methodology."
      endpoint="/climatecarbon/projects"
      columns={[
        { key: "name", label: "Project" },
        { key: "county", label: "County" },
        { key: "methodology", label: "Methodology" },
        { key: "status", label: "Status" },
        { key: "areaHa", label: "Area (ha)", format: "number" },
      ]}
      fields={[
        { name: "name", label: "Project name", required: true },
        { name: "county", label: "County", required: true },
        { name: "methodology", label: "Methodology" },
        { name: "areaHa", label: "Area (ha)", type: "number" },
      ]}
      noticeMode="manual"
      noticeTitle="Project design, not certified issuance"
      noticeBody="Project records describe intent and boundaries. Method approval, additionality and independent validation are external processes."
    />
  );
}
