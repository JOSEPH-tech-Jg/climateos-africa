import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimatePulseMapsPage() {
  return (
    <ModuleSubpage
      moduleKey="climatepulse"
      title="Farm locations"
      subtitle="Coordinates stored on farm records in this tenant."
      endpoint="/climateshield/farms"
      columns={[
        { key: "name", label: "Farm" },
        { key: "county", label: "County" },
        { key: "lat", label: "Latitude", format: "number" },
        { key: "lng", label: "Longitude", format: "number" },
        { key: "areaHa", label: "Area (ha)", format: "number" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="A location register, not a live map layer"
      noticeBody="This page lists recorded coordinates. PostGIS rendering, field boundaries and satellite basemaps are not connected in this environment."
    />
  );
}
