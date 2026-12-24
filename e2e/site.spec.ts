import type { Locator } from "@playwright/test";
import { expect, expectNoSideScroll, sitemapPaths, test } from "./fixtures";

/** An Amazon.es link with our tracking ID, marked as sponsored. Returns its search words. */
async function expectAmazonLink(link: Locator) {
  await expect(link).toHaveAttribute("rel", /sponsored/);
  const url = new URL((await link.getAttribute("href"))!);
  expect(url.host).toBe("www.amazon.es");
  expect(url.searchParams.get("tag")).toMatch(/-21$/);
  return url.searchParams.get("k");
}

test("quiz: answers become a search, matching mattresses and accessories", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#result")).toBeHidden();
  await page.locator('#quiz input[name="size"][value="70x140"]').check({ force: true });
  await page.locator('#quiz input[name="material"][value="latex"]').check({ force: true });
  await page.locator("#quiz button[type=submit]").click();

  await expect(page.locator("#result")).toBeVisible();
  await expect(page.locator("#r-what")).toContainText("70 × 140 cm");
  expect(await expectAmazonLink(page.locator("#r-search"))).toContain("colchon cuna 70x140 latex");
  await expect(page.locator("#r-list article").first()).toContainText(/látex/i);
  for (const link of await page.locator("#r-list a.btn, #r-acc a.btn").all()) await expectAmazonLink(link);
  await expectNoSideScroll(page);
});

test("quiz: every cot size gives at least one mattress", async ({ page }) => {
  await page.goto("/");
  const sizes = page.locator('#quiz input[name="size"]');
  const count = await sizes.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    await page.goto("/"); // fresh page: the results scroll smoothly, which would move the next click
    await sizes.nth(i).check({ force: true });
    await page.locator("#quiz button[type=submit]").click();
    await expect(page.locator("#r-list article").first()).toBeVisible();
  }
});

test("cot measurer: exact, decimal comma, too much gap and invalid input", async ({ page }) => {
  await page.goto("/medidor-cuna/");
  const measure = async (a: string, b: string) => {
    await page.locator('#fit input[name="a"]').fill(a);
    await page.locator('#fit input[name="b"]').fill(b);
    await page.locator("#fit button[type=submit]").click();
  };
  await measure("60", "120");
  await expect(page.locator("#o-title")).toHaveText("Busca un colchón de 60 × 120 cm");
  await expect(page.locator("#o-text")).toContainText("Encaja sin huecos");
  await expect(page.locator('#o-actions a[href="/colchones/60x120/"]')).toBeVisible();
  await expectAmazonLink(page.locator("#o-actions a[target=_blank]"));

  await measure("61,5", "121");
  await expect(page.locator("#o-text")).toContainText("1,5 cm de holgura de ancho");

  // Safety: a gap over 3 cm must never be shown as a fit.
  await measure("65", "130");
  await expect(page.locator("#o-title")).toHaveText("Ninguna medida estándar encaja bien");

  await measure("", "abc");
  await expect(page.locator("#o-title")).toHaveText("Revisa las medidas");
  await expect(page.locator("#o-actions")).toBeEmpty();
});

test("TOG calculator: recommended, too warm and invalid temperatures", async ({ page }) => {
  await page.goto("/calculadora-tog/");
  const calc = async (t: string) => {
    await page.locator('#tog input[name="t"]').fill(t);
    await page.locator("#tog button[type=submit]").click();
  };
  await calc("19,5");
  await expect(page.locator("#o-title")).toHaveText("Temperatura recomendada (19,5 °C)");
  await expect(page.locator("#o-tog")).toContainText("TOG");
  await calc("30");
  await expect(page.locator("#o-title")).toContainText("Hace mucho calor");
  await expect(page.locator("#o-tog")).toContainText("no indica un saco");
  await calc("hola");
  await expect(page.locator("#o-title")).toHaveText("Revisa la temperatura");
  await expect(page.locator("#o-tog")).toBeEmpty();
});

test("newborn checklist: ticks survive a reload and can be cleared", async ({ page }) => {
  await page.goto("/guias/lista-recien-nacido/");
  const boxes = page.locator("#list input[type=checkbox]");
  await boxes.nth(0).check();
  await boxes.nth(2).check();
  await expect(page.locator("#count")).toHaveText("2");

  await page.reload();
  await expect(boxes.nth(0)).toBeChecked();
  await expect(boxes.nth(1)).not.toBeChecked();
  await expect(page.locator("#count")).toHaveText("2");

  page.once("dialog", (d) => d.dismiss());
  await page.locator("#reset").click();
  await expect(page.locator("#count")).toHaveText("2");
  page.once("dialog", (d) => d.accept());
  await page.locator("#reset").click();
  await expect(page.locator("#count")).toHaveText("0");
  await page.reload();
  await expect(boxes.nth(0)).not.toBeChecked();
});

test("every page fits a phone screen", async ({ page }) => {
  const paths = sitemapPaths();
  expect(paths.length).toBeGreaterThan(10);
  for (const path of paths) {
    await test.step(path, async () => {
      await page.goto(path);
      await expectNoSideScroll(page);
    });
  }
});

test("buying guides link to the right mattresses", async ({ page }) => {
  await page.goto("/guias/medidas-colchon-cuna/");
  const row = page.locator("article table tr", { hasText: "70 × 140" });
  await expect(row.locator('a[href="/colchones/70x140/"]')).toBeVisible();
  expect(await expectAmazonLink(row.locator("a[target=_blank]"))).toBe("colchon cuna 70x140");

  await page.goto("/guias/como-elegir-colchon-bebe/");
  const cards = page.locator("article.product");
  await expect(cards).toHaveCount(4);
  for (const link of await cards.locator("a.btn").all()) await expectAmazonLink(link);
});

test("cot model guide: bar cots link to mattresses, co-sleepers never do", async ({ page }) => {
  await page.goto("/guias/medida-colchon-por-modelo-cuna/");
  const [bar, own] = [page.locator("table.models").nth(0), page.locator("table.models").nth(1)];
  await expect(bar.locator("tr", { hasText: "IKEA" }).locator('a[href="/colchones/60x120/"]')).toBeVisible();
  await expect(own.locator("tr", { hasText: "Next2Me Dream" })).toBeVisible();
  await expect(own.locator("a")).toHaveCount(0);
});
