import { serve } from "@climateos/server-kit";
import { BuyerService } from "./buyer.service";
import { SellerService } from "./seller.service";
import { AuctionService } from "./auction.service";
import { PricingService } from "./pricing.service";
import { TradeService } from "./trade.service";

const buyers = new BuyerService();
const sellers = new SellerService();
const auctions = new AuctionService();
const pricing = new PricingService();
const trades = new TradeService();

serve("market-service", Number(process.env.PORT ?? 8005), {
  "GET /buyers": () => buyers.list(),
  "GET /sellers": () => sellers.list(),
  "GET /auctions": () => auctions.open(),
  "GET /pricing": () => pricing.series(),
  "GET /trades": () => trades.book(),
});
