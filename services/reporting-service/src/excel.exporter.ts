export class ExcelExporter {
  render(rows: Record<string, string | number>[]) {
    const header = Object.keys(rows[0] ?? {}).join(",");
    const body = rows.map((row) => Object.values(row).join(",")).join("\n");
    return { format: "xlsx", csv: header + "\n" + body };
  }
}
