import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimateFinanceCreditScorePage() {
  return (
    <ModuleSubpage
      moduleKey="climatefinance"
      title="Indicative credit indicator"
      subtitle="Stored profile factors with an explicit decision boundary."
      endpoint="/climatefinance/credit-score"
      report
      noticeMode="partial"
      noticeTitle="Not a lender decision"
      noticeBody="This indicator summarises stored profile records. It has not been fairness-tested and must not be used to deny credit without human review and applicable consent."
    />
  );
}
