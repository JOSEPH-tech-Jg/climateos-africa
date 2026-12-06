import { serve } from "@climateos/server-kit";
import { farmers } from "@climateos/utilities";
import { ReportService } from "./report.service";
import { PdfExporter } from "./pdf.exporter";
import { ExcelExporter } from "./excel.exporter";
const reports = new ReportService();
const pdf = new PdfExporter();
const excel = new ExcelExporter();
serve("reporting-service", Number(process.env.PORT ?? 8008), {
  "GET /reports": () => reports.list(),
  "POST /exports/pdf": ({ body }) => pdf.render((body as { title?: string })?.title ?? "ClimateOS report"),
  "GET /exports/excel": () => excel.render(farmers.map((farmer) => ({ name: farmer.name, county: farmer.county, score: farmer.creditScore }))),
});
