import fs from "node:fs";
import path from "node:path";

export class DataLake {
  constructor(private readonly directory: string) {
    fs.mkdirSync(directory, { recursive: true });
  }
  append(zone: string, record: unknown): void {
    const file = path.join(this.directory, zone + ".jsonl");
    fs.appendFileSync(file, JSON.stringify(record) + "\n");
  }
}
