import { test, expect } from "@playwright/test";

const API = "http://localhost:4000/api";

async function apiIsUp(request: import("@playwright/test").APIRequestContext) {
  try {
    const response = await request.get(`${API}/health`, { timeout: 5_000 });
    return response.ok();
  } catch {
    return false;
  }
}

test.describe("live API integration", () => {
  test("seeded farmer can sign in and see farm-specific weather", async ({
    page,
    request,
  }) => {
    test.skip(!(await apiIsUp(request)), "API is not running on port 4000");

    await page.goto("/login");
    await page.getByLabel("Email or phone").fill("farmer@climateos.africa");
    await page.getByLabel("Password", { exact: true }).fill("DemoFarmer2026!");
    await page.getByRole("button", { name: "Sign in", exact: true }).click();

    await page.waitForURL("/", { timeout: 20_000 });
    await expect(page.getByText(/Hello, Wanjiku/)).toBeVisible();
    await expect(page.getByText("Live weather").first()).toBeVisible();
    await expect(page.getByText(/Nakuru/).first()).toBeVisible();
  });

  test("admin can open the console, read summary and export", async ({
    page,
    request,
  }) => {
    test.skip(!(await apiIsUp(request)), "API is not running on port 4000");

    await page.goto("/login");
    await page.getByLabel("Email or phone").fill("admin@climateos.africa");
    await page.getByLabel("Password", { exact: true }).fill("AdminDemo2026!");
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await page.waitForURL("/", { timeout: 20_000 });

    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Tenant summary" })).toBeVisible();
    await expect(page.getByRole("button", { name: /farmers CSV/i })).toBeVisible();
    await expect(page.getByText("Recent audit events")).toBeVisible();
  });
});
