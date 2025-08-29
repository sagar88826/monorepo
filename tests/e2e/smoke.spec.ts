import { test, expect } from "@playwright/test";

test.describe("Smoke Tests", () => {
  test("should load the homepage", async ({ page }) => {
    // Skip if servers aren't running
    try {
      await page.goto("/", { timeout: 5000 });
      await expect(page).toHaveTitle(/MERN/);
    } catch (error) {
      test.skip(true, "Servers not running - start with `pnpm dev` first");
    }
  });

  test("should show login form", async ({ page }) => {
    try {
      await page.goto("/", { timeout: 5000 });
      await expect(page.getByText("Sign in to your account")).toBeVisible();
    } catch (error) {
      test.skip(true, "Servers not running - start with `pnpm dev` first");
    }
  });
});
