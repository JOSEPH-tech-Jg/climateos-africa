import { ClimateMarketService } from "./climatemarket.service";

function buildPrisma(listings: any[]) {
  return {
    marketListing: {
      findMany: jest.fn().mockResolvedValue(listings),
    },
  } as any;
}

function buildVision() {
  return {
    priceForecast: jest.fn().mockResolvedValue({ status: "insufficient_data" }),
  } as any;
}

describe("ClimateMarketService.getPricing", () => {
  it("summarises asking prices without presenting them as transactions", async () => {
    const service = new ClimateMarketService(
      buildPrisma([
        { commodity: "maize", currency: "KES", pricePerKg: 80, quantityKg: 100 },
        { commodity: "maize", currency: "KES", pricePerKg: 100, quantityKg: 200 },
        { commodity: "maize", currency: "KES", pricePerKg: 90, quantityKg: 50 },
      ]),
      buildVision(),
    );

    const result = await service.getPricing("org_demo_ke", "maize");

    expect(result.basis).toBe("asking_prices_from_open_listings");
    expect(result.transactionPrices).toBe(false);
    expect(result.prices).toHaveLength(1);
    const [price] = result.prices;
    expect(price.sampleSize).toBe(3);
    expect(price.min).toBe(80);
    expect(price.max).toBe(100);
    expect(price.average).toBe(90);
    expect(price.median).toBe(90);
    expect(price.listedQuantityKg).toBe(350);
    expect(result.caveats.join(" ")).toContain("not completed transaction prices");
  });

  it("returns a null range when no listing carries a positive price", async () => {
    const service = new ClimateMarketService(
      buildPrisma([
        { commodity: "beans", currency: "KES", pricePerKg: 0, quantityKg: 10 },
      ]),
      buildVision(),
    );

    const [price] = (await service.getPricing("org_demo_ke")).prices;
    expect(price.sampleSize).toBe(0);
    expect(price.min).toBeNull();
    expect(price.max).toBeNull();
    expect(price.average).toBeNull();
    expect(price.median).toBeNull();
  });

  it("scopes listings to the tenant and open status", async () => {
    const prisma = buildPrisma([]);
    const service = new ClimateMarketService(prisma, buildVision());

    await service.getPricing("org_demo_ke");

    expect(prisma.marketListing.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { tenantId: "org_demo_ke", status: "open" } }),
    );
  });
});
