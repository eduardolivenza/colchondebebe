import { readFileSync } from "node:fs";
import { test as base, expect, type Page } from "@playwright/test";

/** `page` that fails the test on any uncaught script error. */
export const test = base.extend({
  page: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await use(page);
    expect(errors, "uncaught script errors").toEqual([]);
  },
});
export { expect };

/** The page must not be wider than the phone screen. */
export async function expectNoSideScroll(page: Page) {
  const content = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(content).toBeLessThanOrEqual(page.viewportSize()!.width);
}

/** Paths of all indexed pages, from the built sitemap. */
export const sitemapPaths = () =>
  [...readFileSync("dist/sitemap-0.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
