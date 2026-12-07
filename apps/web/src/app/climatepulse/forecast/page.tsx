import { ModuleSubpage } from "@/components/ModuleSubpage";

export default function ClimatePulseForecastPage() {
  return (
    <ModuleSubpage
      moduleKey="climatepulse"
      title="Forecast and prediction records"
      subtitle="Screening outputs with model, label and confidence."
      endpoint="/climatepulse/predictions"
      columns={[
        { key: "model", label: "Model" },
        { key: "label", label: "Label" },
        { key: "score", label: "Score", format: "number" },
        { key: "confidence", label: "Confidence", format: "number" },
        { key: "horizonDays", label: "Horizon (days)", format: "number" },
        { key: "generatedAt", label: "Generated", format: "date" },
      ]}
      readOnly
      noticeMode="partial"
      noticeTitle="Screening records, not validated forecasts"
      noticeBody="These records are rule-based screening outputs. The live weather forecast is on the ClimatePulse overview and each response carries its source and timestamp."
    />
  );
}
