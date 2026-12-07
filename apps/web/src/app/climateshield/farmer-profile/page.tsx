import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateShieldFarmerProfilePage() {
  return (
    <ModuleSubpage
      moduleKey="climateshield"
      title="Farmer profiles"
      subtitle="Farmer records available to roles that need them."
      endpoint="/climateshield/farmers"
      columns={[
        { key: "name", label: "Farmer" },
        { key: "phone", label: "Phone" },
        { key: "county", label: "County" },
        { key: "hectares", label: "Hectares", format: "number" },
        { key: "primaryCrop", label: "Primary crop" },
        { key: "creditScore", label: "Recorded score", format: "number" },
      ]}
      readOnly
      noticeMode="manual"
      noticeTitle="Sensitive farmer identifiers"
      noticeBody="Phone and profile data are visible only to roles with a legitimate need. Phone, national ID and business-registry verification are not connected."
    />
  );
}
