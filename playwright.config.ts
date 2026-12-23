// Browser tests of the built site (dist/): run `pnpm build` first, then `pnpm test:e2e`.
// Uses the installed Google Chrome; GitHub's ubuntu runners have it, so CI downloads no browser.
import { defineConfig } from "@playwright/test";

const CI = Boolean(process.env.CI);
const port = 4332; // not 4321, so a running `pnpm dev` is never tested by mistake

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  reporter: "list",
  use: {
    channel: "chrome",
    baseURL: `http://localhost:${port}`,
    locale: "es-ES",
    // A small, common phone; what fits here fits on bigger ones.
    viewport: { width: 360, height: 780 },
    isMobile: true,
    hasTouch: true,
    trace: "retain-on-failure",
  },
  webServer: {
    // --ignore-lock: always our own server, in the foreground (when an AI agent runs the tests,
    // Astro would otherwise start it in the background and exit).
    command: `pnpm preview --port ${port} --ignore-lock`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
  },
});
