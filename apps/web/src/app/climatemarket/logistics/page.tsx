import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateMarketLogisticsPage() {
  return (
    <ModuleSubpage
      moduleKey="climatemarket"
      title="Logistics"
      subtitle="Truck bookings and delivery requests."
      endpoint="/climatelogistics/truck-bookings"
      columns={[
        { key: "pickup", label: "Pickup" },
        { key: "dropoff", label: "Drop-off" },
        { key: "tonnes", label: "Tonnes", format: "number" },
        { key: "scheduledFor", label: "Scheduled", format: "date" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "pickup", label: "Pickup", required: true },
        { name: "dropoff", label: "Drop-off", required: true },
        { name: "tonnes", label: "Tonnes", type: "number", required: true },
      ]}
      noticeMode="manual"
      noticeTitle="Requests, not confirmed capacity"
      noticeBody="Bookings are requests. Vehicle availability, tracking and delivery confirmation are not guaranteed by ClimateOS."
    />
  );
}
