import { test, expect, type Page } from "@playwright/test";

const WEATHER = {
  source: "open-meteo",
  county: "Nakuru",
  generatedAt: "2026-12-06T08:00:00.000Z",
  current: {
    tempC: 25,
    rainfallMm: 0,
    humidityPct: 61,
    windKph: 12,
    soilMoisturePct: 28,
  },
  daily: Array.from({ length: 7 }, (_, index) => ({
    date: `2026-12-${String(index + 6).padStart(2, "0")}`,
    rainfallMm: index < 5 ? 6 : 0,
    tempMaxC: 27,
    tempMinC: 15,
    precipitationProbability: 40,
  })),
  advisory: {
    en: "Soil moisture is low at 28%. Irrigate early in the morning.",
    sw: "Unyevu wa udongo uko chini kwa 28%. Mwagilia asubuhi na mapema.",
  },
};

async function mockPublicApi(page: Page) {
  await page.route("**/api/auth/me", (route) =>
    route.fulfill({
      status: 401,
      contentType: "application/json",
      body: JSON.stringify({ message: "Unauthorized" }),
    }),
  );
  await page.route("**/api/integrations/weather**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(WEATHER),
    }),
  );
  await page.route("**/api/system/analytics/events", (route) =>
    route.fulfill({
      status: 202,
      contentType: "application/json",
      body: JSON.stringify({ accepted: true }),
    }),
  );
}

test.describe("public experience", () => {
  test.beforeEach(async ({ page }) => {
    await mockPublicApi(page);
  });

  test("home renders live weather, skip link and keyboard prompt", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/ClimateOS Africa/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Rain is holding",
    );
    await expect(page.getByText("25°C")).toBeVisible();
    await expect(page.getByText("28%").first()).toBeVisible();
    await expect(page.getByText("30 mm")).toBeVisible();
    await expect(page.getByText("Sign in for advice for your farm")).toBeVisible();
    await expect(page.getByRole("link", { name: "Skip to main content" })).toHaveCount(1);

    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog", { name: "Ask ClimateAI" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Ask ClimateAI" })).toHaveCount(0);
  });

  test("language switcher translates the moment copy", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "KI", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Mvua imesimama",
    );
    await expect(page.getByText("Hali ya hewa halisi").first()).toBeVisible();
  });

  test("manifest, robots and sitemap are served", async ({ request }) => {
    const manifest = await request.get("/manifest.webmanifest");
    expect(manifest.ok()).toBeTruthy();
    const manifestJson = await manifest.json();
    expect(manifestJson.name).toContain("ClimateOS Africa");
    expect(manifestJson.icons.length).toBeGreaterThan(0);

    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    expect(await robots.text()).toContain("Sitemap:");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    expect(await sitemap.text()).toContain("/climatepulse");
  });

  test("offline page is available", async ({ page }) => {
    await page.goto("/offline");
    await expect(page.getByRole("heading", { name: "You are offline" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Try again" })).toBeVisible();
  });

  test("admin console requires an operator sign-in", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Admin console" })).toBeVisible();
    await expect(
      page.getByText("Sign in with an operator account to view the admin console."),
    ).toBeVisible();
  });

  test("module page shows live records", async ({ page }) => {
    await page.route("**/api/climatepulse/alerts", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: "alert_1",
            severity: "watch",
            message: "Mock drought watch",
            county: "Nakuru",
            issuedAt: "2026-12-06T08:00:00.000Z",
          },
        ]),
      }),
    );
    await page.goto("/climatepulse");
    await expect(page.getByRole("heading", { name: "Live records" })).toBeVisible();
    await expect(page.getByRole("cell", { name: "Mock drought watch" })).toBeVisible();
  });

  test("registration form exposes required account fields", async ({ page }) => {
    await page.goto("/register");
    await expect(page.getByLabel("Full name")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Password", { exact: true })).toBeVisible();
    await expect(page.getByLabel("Phone (M-Pesa)")).toBeVisible();
    await expect(page.getByText("I agree to my farm data being used for climate alerts.")).toBeVisible();
  });
});
