import { farmers } from "@climateos/utilities";
export class CreditService {
  score(farmerId: string) {
    const farmer = farmers.find((item) => item.id === farmerId);
    if (!farmer) throw new Error("Farmer was not found");
    const band = farmer.creditScore >= 700 ? "prime" : farmer.creditScore >= 640 ? "standard" : "review";
    return { farmerId, score: farmer.creditScore, band, drivers: ["repayment history", "seasonal climate risk", "cooperative tenure"] };
  }
}
