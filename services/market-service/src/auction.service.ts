import { contracts } from "@climateos/utilities";
export class AuctionService { open() { return contracts.filter((contract) => contract.status === "offered"); } }
