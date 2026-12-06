import { carbonCredits } from "@climateos/utilities";
export class MarketplaceService { listings() { return carbonCredits.filter((credit) => credit.status === "listed" || credit.status === "pending"); } }
