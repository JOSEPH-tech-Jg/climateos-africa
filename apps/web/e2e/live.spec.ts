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

  test("refresh rotates tokens, logout revokes them and RBAC holds", async ({
    request,
  }) => {
    test.skip(!(await apiIsUp(request)), "API is not running on port 4000");

    const login = await request.post(`${API}/auth/login`, {
      data: {
        identifier: "farmer@climateos.africa",
        password: "DemoFarmer2026!",
      },
    });
    expect(login.ok()).toBeTruthy();
    const first = await login.json();

    const rotated = await request.post(`${API}/auth/refresh`, {
      data: { refreshToken: first.refreshToken },
    });
    expect(rotated.ok()).toBeTruthy();
    const second = await rotated.json();
    expect(second.refreshToken).not.toBe(first.refreshToken);

    // The old token must not be reusable after rotation.
    const reuse = await request.post(`${API}/auth/refresh`, {
      data: { refreshToken: first.refreshToken },
    });
    expect(reuse.status()).toBe(401);

    // A farmer must not reach the operator audit log.
    const denied = await request.get(`${API}/system/audit-logs`, {
      headers: { Authorization: `Bearer ${second.accessToken}` },
    });
    expect(denied.status()).toBe(403);

    const logout = await request.post(`${API}/auth/logout`, {
      data: { refreshToken: second.refreshToken },
    });
    expect(logout.ok()).toBeTruthy();

    // Logout must revoke the session server-side, not just clear cookies.
    const afterLogout = await request.post(`${API}/auth/refresh`, {
      data: { refreshToken: second.refreshToken },
    });
    expect(afterLogout.status()).toBe(401);
  });

  test("operator provisions a pilot account and it must change its password", async ({
    request,
  }) => {
    test.skip(!(await apiIsUp(request)), "API is not running on port 4000");

    const admin = await request.post(`${API}/auth/login`, {
      data: {
        identifier: "admin@climateos.africa",
        password: "AdminDemo2026!",
      },
    });
    expect(admin.ok()).toBeTruthy();
    const adminTokens = await admin.json();

    const stamp = Date.now();
    const email = `pilot-${stamp}@example.org`;
    const phone = `07${String(Math.floor(10_000_000 + Math.random() * 89_999_999))}`;

    const provisioned = await request.post(`${API}/system/users`, {
      headers: { Authorization: `Bearer ${adminTokens.accessToken}` },
      data: {
        fullName: "Pilot Reviewer",
        email,
        phone,
        role: "ngo",
      },
    });
    expect(provisioned.ok()).toBeTruthy();
    const account = await provisioned.json();
    expect(account.user.email).toBe(email);
    expect(account.user.mustChangePassword).toBe(true);
    expect(account.temporaryPassword).toMatch(/^(?=.*[A-Za-z])(?=.*\d).{16}$/);

    const firstLogin = await request.post(`${API}/auth/login`, {
      data: { identifier: email, password: account.temporaryPassword },
    });
    expect(firstLogin.ok()).toBeTruthy();
    const firstTokens = await firstLogin.json();
    expect(firstTokens.user.mustChangePassword).toBe(true);

    // Every route except the password-change allowlist is blocked.
    const blocked = await request.get(`${API}/climatepulse/outlook`, {
      headers: { Authorization: `Bearer ${firstTokens.accessToken}` },
    });
    expect(blocked.status()).toBe(403);

    const changed = await request.post(`${API}/auth/change-password`, {
      headers: { Authorization: `Bearer ${firstTokens.accessToken}` },
      data: {
        currentPassword: account.temporaryPassword,
        newPassword: "PilotReviewer2026!",
      },
    });
    expect(changed.ok()).toBeTruthy();
    const changedTokens = await changed.json();
    expect(changedTokens.user.mustChangePassword).toBe(false);

    // The temporary password no longer works; the chosen one does.
    const oldPassword = await request.post(`${API}/auth/login`, {
      data: { identifier: email, password: account.temporaryPassword },
    });
    expect(oldPassword.status()).toBe(401);

    const newPassword = await request.post(`${API}/auth/login`, {
      data: { identifier: email, password: "PilotReviewer2026!" },
    });
    expect(newPassword.ok()).toBeTruthy();

    // The session is no longer restricted after the change.
    const unblocked = await request.get(`${API}/climatepulse/outlook`, {
      headers: { Authorization: `Bearer ${changedTokens.accessToken}` },
    });
    expect([200, 201]).toContain(unblocked.status());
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
    await page.waitForURL("/admin", { timeout: 20_000 });

    await expect(page.getByRole("heading", { name: "Tenant summary" })).toBeVisible();
    await expect(page.getByRole("button", { name: /farmers CSV/i })).toBeVisible();
    await expect(page.getByText("Recent audit events")).toBeVisible();
  });
});
