export class PdfExporter {
  render(title: string) {
    return { format: "pdf", title, bytes: Buffer.from("%PDF-1.4\n% ClimateOS report " + title).toString("base64") };
  }
}
