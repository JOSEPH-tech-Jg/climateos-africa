import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateShieldFieldMapperPage() {
  return (
    <ModuleSubpage
      moduleKey="climateshield"
      title="Field mapper"
      subtitle="Crop and area attributes for fields in this tenant."
      endpoint="/climateshield/fields"
      columns={[
        { key: "name", label: "Field" },
        { key: "crop", label: "Crop" },
        { key: "areaHa", label: "Area (ha)", format: "number" },
        { key: "soilType", label: "Soil" },
        { key: "plantingWindow", label: "Planting window" },
      ]}
      fields={[
        { name: "name", label: "Field name", required: true },
        { name: "crop", label: "Crop", required: true },
        { name: "areaHa", label: "Area (ha)", type: "number", required: true },
        { name: "soilType", label: "Soil type" },
      ]}
      noticeMode="manual"
      noticeTitle="Field attributes, not surveyed polygons"
      noticeBody="Fields store crop and area attributes. GPS polygon capture, geometry validation and satellite boundary detection are not yet connected."
    />
  );
}
