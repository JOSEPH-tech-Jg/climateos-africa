import { transactions, wallets } from "@climateos/utilities";
export class WalletService {
  accounts() {
    return wallets.map((wallet) => ({ ...wallet, entries: transactions.filter((entry) => entry.walletId === wallet.id) }));
  }
}
