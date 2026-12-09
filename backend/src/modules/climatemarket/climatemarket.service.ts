import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { VisionService } from "../vision/vision.service";

@Injectable()
export class ClimateMarketService {
  constructor(
    private prisma: PrismaService,
    private readonly vision: VisionService,
  ) {}

  async getListings(tenantId: string) {
    return this.prisma.marketListing.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
  }

  async createListing(data: any) {
    return this.prisma.marketListing.create({ data });
  }

  async getOrders(tenantId: string) {
    return this.prisma.marketOrder.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
  }

  async createOrder(data: any) {
    return this.prisma.marketOrder.create({ data });
  }

  /**
   * Asking prices from open seller listings. This is deliberately not labelled
   * as a transaction price or a forecast.
   */
  async getPricing(tenantId: string, commodity?: string) {
    const listings = await this.prisma.marketListing.findMany({
      where: {
        tenantId,
        status: "open",
        ...(commodity ? { commodity } : {}),
      },
      take: 500,
    });
    const groups = new Map<
      string,
      { commodity: string; currency: string; prices: number[]; quantityKg: number }
    >();
    for (const listing of listings) {
      const key = `${listing.commodity}:${listing.currency}`;
      const entry =
        groups.get(key) ??
        {
          commodity: listing.commodity,
          currency: listing.currency,
          prices: [],
          quantityKg: 0,
        };
      if (listing.pricePerKg > 0) entry.prices.push(listing.pricePerKg);
      entry.quantityKg += listing.quantityKg;
      groups.set(key, entry);
    }
    const prices = [...groups.values()].map((entry) => {
      const sorted = [...entry.prices].sort((a, b) => a - b);
      const sum = sorted.reduce((total, value) => total + value, 0);
      return {
        commodity: entry.commodity,
        currency: entry.currency,
        sampleSize: sorted.length,
        min: sorted[0] ?? null,
        max: sorted[sorted.length - 1] ?? null,
        average: sorted.length ? Math.round((sum / sorted.length) * 100) / 100 : null,
        median: sorted.length
          ? sorted[Math.floor((sorted.length - 1) / 2)]
          : null,
        listedQuantityKg: entry.quantityKg,
      };
    });
    const forecasts = await Promise.all(
      prices.slice(0, 5).map((entry) =>
        this.vision.priceForecast(tenantId, entry.commodity),
      ),
    );

    return {
      generatedAt: new Date().toISOString(),
      basis: "asking_prices_from_open_listings",
      transactionPrices: false,
      commodity: commodity ?? "all",
      prices,
      forecasts,
      caveats: [
        "These are seller asking prices, not completed transaction prices.",
        "Small samples and self-reported quantities can be biased.",
        "No price forecast or guaranteed buyer is implied.",
      ],
    };
  }

  async getBuyers(tenantId: string) {
    const orders = await this.prisma.marketOrder.findMany({
      where: { tenantId },
      take: 500,
    });
    const buyers = new Map<
      string,
      {
        buyerName: string;
        orders: number;
        quantityKg: number;
        value: number;
        currency: string;
        statuses: Record<string, number>;
        lastOrderAt: Date;
      }
    >();
    for (const order of orders) {
      const name = order.buyerName?.trim() || "Unnamed buyer";
      const entry =
        buyers.get(name) ??
        {
          buyerName: name,
          orders: 0,
          quantityKg: 0,
          value: 0,
          currency: order.currency,
          statuses: {},
          lastOrderAt: order.createdAt,
        };
      entry.orders += 1;
      entry.quantityKg += order.quantityKg;
      entry.value += order.quantityKg * order.pricePerKg;
      entry.statuses[order.status] = (entry.statuses[order.status] ?? 0) + 1;
      if (order.createdAt > entry.lastOrderAt) entry.lastOrderAt = order.createdAt;
      buyers.set(name, entry);
    }
    return {
      generatedAt: new Date().toISOString(),
      buyers: [...buyers.values()].sort((a, b) => b.value - a.value),
      note:
        "Buyers are derived from order records in this workspace. Identity, creditworthiness and delivery history are not independently verified.",
    };
  }

  async getContracts(tenantId: string) {
    const orders = await this.prisma.marketOrder.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    const contractStatuses = ["accepted", "contracted", "fulfilled", "cancelled"];
    return {
      generatedAt: new Date().toISOString(),
      contracts: orders
        .filter((order) => contractStatuses.includes(order.status))
        .map((order) => ({
          id: order.id,
          listingId: order.listingId,
          buyerName: order.buyerName,
          quantityKg: order.quantityKg,
          pricePerKg: order.pricePerKg,
          currency: order.currency,
          status: order.status,
          terms: (order.metadata as Record<string, unknown> | null)?.terms ?? null,
          createdAt: order.createdAt,
        })),
      pendingOffers: orders.filter((order) => order.status === "pending").length,
      note:
        "Contract records capture terms entered in ClimateOS. Signature, escrow and settlement are not connected.",
    };
  }

  async getMarketplace(tenantId: string) {
    const [listings, orders] = await Promise.all([
      this.prisma.marketListing.findMany({
        where: { tenantId, status: "open" },
        orderBy: { createdAt: "desc" },
        take: 200,
      }),
      this.prisma.marketOrder.findMany({
        where: { tenantId },
        orderBy: { createdAt: "desc" },
        take: 200,
      }),
    ]);
    return {
      generatedAt: new Date().toISOString(),
      listings,
      orders,
      summary: {
        openListings: listings.length,
        openOrders: orders.filter((order) => order.status === "pending").length,
        commodities: [...new Set(listings.map((listing) => listing.commodity))],
      },
    };
  }
}
