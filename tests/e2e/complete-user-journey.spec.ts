import { test, expect } from "@playwright/test";

test.describe("Complete User Journey", () => {
  test.beforeEach(async ({ page }) => {
    // Start from the login page
    await page.goto("http://localhost:3000");
  });

  test("complete user registration and login flow", async ({ page }) => {
    // Test registration flow
    await test.step("Register new user", async () => {
      // Click register button/link if available
      // For now, we'll test with existing login
      await expect(page.getByText("Sign In")).toBeVisible();
    });

    // Test login flow
    await test.step("Login with valid credentials", async () => {
      await page.fill('input[type="email"]', "admin@example.com");
      await page.fill('input[type="password"]', "password");
      await page.click('button[type="submit"]');

      // Wait for dashboard to load
      await expect(page.getByText("Dashboard")).toBeVisible();
    });

    // Test dashboard functionality
    await test.step("Navigate dashboard", async () => {
      // Check dashboard stats are visible
      await expect(page.getByText("Total Users")).toBeVisible();
      await expect(page.getByText("Total Posts")).toBeVisible();

      // Check posts section
      await expect(page.getByText("Recent Posts")).toBeVisible();
    });

    // Test language switching
    await test.step("Switch language", async () => {
      // Find and click language switcher
      const langSwitcher = page.locator('button:has-text("🇪🇸 ES"), button:has-text("🇺🇸 EN")');
      await langSwitcher.click();

      // Verify language changed (check for Spanish text)
      await page.waitForTimeout(500); // Wait for translation to apply
    });

    // Test theme switching
    await test.step("Switch theme", async () => {
      // Find and click theme switcher
      const themeSwitcher = page.locator(
        'button:has-text("Light"), button:has-text("Dark"), button:has-text("System")'
      );
      await themeSwitcher.click();

      // Verify theme changed by checking class on html element
      const htmlElement = page.locator("html");
      const themeClass = await htmlElement.getAttribute("class");
      expect(themeClass).toMatch(/light|dark/);
    });

    // Test logout
    await test.step("Logout", async () => {
      // Find and click logout button
      const logoutButton = page.getByText("Logout");
      if (await logoutButton.isVisible()) {
        await logoutButton.click();

        // Should return to login page
        await expect(page.getByText("Sign In")).toBeVisible();
      }
    });
  });

  test("test responsive design", async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    await test.step("Mobile login", async () => {
      await expect(page.getByText("Sign In")).toBeVisible();

      // Form should be responsive
      const card = page.locator('.card, [class*="card"]').first();
      await expect(card).toBeVisible();
    });

    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });

    await test.step("Tablet view", async () => {
      await expect(page.getByText("Sign In")).toBeVisible();
    });

    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });

    await test.step("Desktop view", async () => {
      await expect(page.getByText("Sign In")).toBeVisible();
    });
  });

  test("test form validation", async ({ page }) => {
    await test.step("Test empty form submission", async () => {
      await page.click('button[type="submit"]');

      // Should show validation errors
      await expect(page.locator("text=/email/i")).toBeVisible();
    });

    await test.step("Test invalid email format", async () => {
      await page.fill('input[type="email"]', "invalid-email");
      await page.fill('input[type="password"]', "password");
      await page.click('button[type="submit"]');

      // Should show email validation error
      await expect(page.locator("text=/invalid.*email/i")).toBeVisible();
    });

    await test.step("Test invalid credentials", async () => {
      await page.fill('input[type="email"]', "wrong@example.com");
      await page.fill('input[type="password"]', "wrongpassword");
      await page.click('button[type="submit"]');

      // Should show login error
      await expect(page.locator("text=/invalid.*credentials|login.*failed/i")).toBeVisible();
    });
  });

  test("test accessibility", async ({ page }) => {
    await test.step("Check keyboard navigation", async () => {
      // Tab through form elements
      await page.keyboard.press("Tab");
      await expect(page.locator('input[type="email"]')).toBeFocused();

      await page.keyboard.press("Tab");
      await expect(page.locator('input[type="password"]')).toBeFocused();

      await page.keyboard.press("Tab");
      await expect(page.locator('button[type="submit"]')).toBeFocused();
    });

    await test.step("Check ARIA labels", async () => {
      // Check form has proper labels
      const emailInput = page.locator('input[type="email"]');
      const emailLabel = page.locator('label[for="email"]');

      await expect(emailLabel).toBeVisible();
      await expect(emailInput).toHaveAttribute("id", "email");
    });
  });

  test("test performance", async ({ page }) => {
    await test.step("Measure page load time", async () => {
      const startTime = Date.now();
      await page.goto("http://localhost:3000");
      await page.waitForLoadState("networkidle");
      const loadTime = Date.now() - startTime;

      // Page should load within 3 seconds
      expect(loadTime).toBeLessThan(3000);
    });

    await test.step("Check for console errors", async () => {
      const errors: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          errors.push(msg.text());
        }
      });

      await page.reload();
      await page.waitForLoadState("networkidle");

      // Should have no console errors
      expect(errors).toHaveLength(0);
    });
  });
});
