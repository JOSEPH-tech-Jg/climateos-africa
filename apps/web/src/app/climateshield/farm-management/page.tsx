import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateShieldFarmManagementPage() {
  return (
    <ModuleSubpage
      moduleKey="climateshield"
      title="Farm management"
      subtitle="Register and review farms in your tenant."
      endpoint="/climateshield/farms"
      columns={[
        { key: "name", label: "Farm" },
        { key: "county", label: "County" },
        { key: "areaHa", label: "Area (ha)", format: "number" },
        { key: "farmerId", label: "Farmer" },
        { key: "createdAt", label: "Added", format: "date" },
      ]}
      fields={[
        { name: "name", label: "Farm name", required: true },
        { name: "county", label: "County", required: true },
        { name: "areaHa", label: "Area (ha)", type: "number", required: true },
        { name: "lat", label: "Latitude", type: "number" },
        { name: "lng", label: "Longitude", type: "number" },
      ]}
      noticeMode="manual"
      noticeTitle="Registration writes a tenant-scoped record"
      noticeBody="Boundary mapping, land-title checks and identity verification are not connected. A farm record is not proof of land ownership."
    />
  );
}
