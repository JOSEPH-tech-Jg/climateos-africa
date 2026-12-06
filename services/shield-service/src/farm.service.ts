import { farms, fields } from "@climateos/utilities";
export class FarmService {
  list() { return farms.map((farm) => ({ ...farm, fields: fields.filter((field) => field.farmId === farm.id) })); }
}
