import { test, expect } from "@playwright/test";

test.describe("Authentication", () => {
  test("should display login form by default", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Sign In" })).toBeVisible();
    await expect(page.getByPlaceholder("Enter your email")).toBeVisible();
    await expect(page.getByPlaceholder("Enter your password")).toBeVisible();
    await expect(page.getByRole("button", { name: "Sign In" })).toBeVisible();
  });

  test("should switch to register form", async ({ page }) => {
    await page.goto("/");

    await page.getByText("Don't have an account? Sign up").click();

    await expect(page.getByRole("heading", { name: "Create Account" })).toBeVisible();
    await expect(page.getByPlaceholder("Enter your name")).toBeVisible();
    await expect(page.getByPlaceholder("Enter your email")).toBeVisible();
    await expect(page.getByPlaceholder("Enter your password")).toBeVisible();
    await expect(page.getByRole("button", { name: "Create Account" })).toBeVisible();
  });

  test("should show validation errors for empty login form", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Sign In" }).click();

    // Check for validation errors (these will appear based on your validation schema)
    await expect(page.getByText("Invalid email address")).toBeVisible();
    await expect(page.getByText("Password is required")).toBeVisible();
  });

  test("should attempt login with valid credentials", async ({ page }) => {
    await page.goto("/");

    await page.getByPlaceholder("Enter your email").fill("admin@example.com");
    await page.getByPlaceholder("Enter your password").fill("password");
    await page.getByRole("button", { name: "Sign In" }).click();

    // Should redirect to dashboard on successful login
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    await expect(page.getByText("Welcome,")).toBeVisible();
  });
});
