import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateShieldDashboardPage() {
  return (
    <ModuleSubpage
      moduleKey="climateshield"
      title="Farm dashboard"
      subtitle="The live farm records behind the module overview."
      endpoint="/climateshield/farms"
      columns={[
        { key: "name", label: "Farm" },
        { key: "county", label: "County" },
        { key: "areaHa", label: "Area (ha)", format: "number" },
        { key: "createdAt", label: "Added", format: "date" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Farm records are tenant-entered"
      noticeBody="Summary cards on the module overview are illustrative. This table is the live record set for your tenant."
    />
  );
}
