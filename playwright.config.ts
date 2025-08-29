import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  timeout: 30000,
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  // Only start web servers if they're not already running
  webServer: process.env.SKIP_WEBSERVER
    ? undefined
    : [
        {
          command: "pnpm dev --filter=server",
          port: 3001,
          reuseExistingServer: true,
          timeout: 60000,
        },
        {
          command: "pnpm dev --filter=web",
          port: 3000,
          reuseExistingServer: true,
          timeout: 60000,
        },
      ],
});
