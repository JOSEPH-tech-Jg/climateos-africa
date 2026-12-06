import { randomBytes } from "node:crypto";
import { farmers as seed, type Farmer } from "@climateos/utilities";

export class FarmerService {
  private records: Farmer[] = [...seed];
  list() { return this.records; }
  register(input: Omit<Farmer, "id">) {
    const farmer = { ...input, id: "frm_" + randomBytes(3).toString("hex") };
    this.records.push(farmer);
    return farmer;
  }
}
