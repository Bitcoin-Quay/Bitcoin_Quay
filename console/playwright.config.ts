import { defineConfig, devices } from "@playwright/test";
import path from "node:path";

const labDir = process.env.QUAY_LAB_DIR ?? "/tmp/quay-console-e2e";
const repoRoot = path.join(__dirname, "..");

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 120_000,
  expect: { timeout: 15_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "on-first-retry",
    ...devices["Desktop Chrome"],
  },
  webServer: [
    {
      command: `bash ${path.join(repoRoot, "scripts/quay-console/lab-e2e-service.sh")}`,
      url: "http://127.0.0.1:8787/health",
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
      env: {
        ...process.env,
        QUAY_LAB_DIR: labDir,
        E2E_RESET: "1",
      },
    },
    {
      command: "npx next dev --port 3100 --hostname 127.0.0.1",
      url: "http://127.0.0.1:3100",
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      cwd: __dirname,
      env: {
        ...process.env,
        QUAY_CONSOLE_SERVICE: "http://127.0.0.1:8787",
      },
    },
  ],
});
