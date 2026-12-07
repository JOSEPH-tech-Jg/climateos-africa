import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateCarbonForestRegistryPage() {
  return (
    <ModuleSubpage
      moduleKey="climatecarbon"
      title="Forest registry"
      subtitle="Tree records, location and recorded carbon estimate."
      endpoint="/climatecarbon/trees"
      columns={[
        { key: "species", label: "Species" },
        { key: "lat", label: "Latitude", format: "number" },
        { key: "lng", label: "Longitude", format: "number" },
        { key: "health", label: "Health" },
        { key: "carbonTco2e", label: "tCO2e", format: "number" },
        { key: "plantedOn", label: "Planted", format: "date" },
      ]}
      fields={[
        { name: "species", label: "Species", required: true },
        { name: "lat", label: "Latitude", type: "number" },
        { name: "lng", label: "Longitude", type: "number" },
        { name: "health", label: "Health", type: "select", options: ["good","watch","poor"] },
      ]}
      noticeMode="manual"
      noticeTitle="Self-reported or operator-entered records"
      noticeBody="Tree records are not proof of survival or ownership. Remote sensing, survival audits and land-title checks are not connected."
    />
  );
}
