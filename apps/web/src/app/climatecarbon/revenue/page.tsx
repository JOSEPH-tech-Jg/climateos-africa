import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateCarbonRevenuePage() {
  return (
    <ModuleSubpage
      moduleKey="climatecarbon"
      title="Carbon revenue"
      subtitle="Estimated value from recorded credit terms."
      endpoint="/climatecarbon/revenue"
      report
      noticeMode="manual"
      noticeTitle="Estimates, not settled payouts"
      noticeBody="Revenue is estimated from recorded credit terms. No registry or buyer settlement account is connected, so no payout is guaranteed."
    />
  );
}
