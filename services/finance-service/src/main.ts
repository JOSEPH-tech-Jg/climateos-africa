import { serve } from "@climateos/server-kit";
import { LoanService } from "./loan.service";
import { WalletService } from "./wallet.service";
import { InsuranceService } from "./insurance.service";
import { CreditService } from "./credit.service";

const loans = new LoanService();
const wallets = new WalletService();
const insurance = new InsuranceService();
const credit = new CreditService();

serve("finance-service", Number(process.env.PORT ?? 8003), {
  "GET /loans": () => loans.book(),
  "GET /wallets": () => wallets.accounts(),
  "GET /insurance": () => insurance.policies(),
  "GET /credit": ({ query }) => credit.score(query.get("farmerId") ?? "frm_otieno"),
});
