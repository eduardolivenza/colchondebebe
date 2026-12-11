// Checks dist/ after `pnpm build`: every internal link points to a built page, and
// every page is in the sitemap (except 404). Exits 1 on any problem.
// --live <url>: instead, checks the deployed site: every sitemap URL returns 200 and
// an unknown URL returns 404.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const liveAt = process.argv.indexOf("--live");
if (liveAt !== -1) {
  const base = process.argv[liveAt + 1]?.replace(/\/$/, "");
  if (!base) {
    console.error("usage: check-site.mjs --live https://example.com");
    process.exit(1);
  }
  const text = async (u) => (await fetch(u)).text();
  // Right after the first deploy to a custom domain, its DNS record may not resolve
  // yet: retry the sitemap for up to 3 minutes before failing.
  for (let attempt = 1; ; attempt++) {
    try {
      const r = await fetch(`${base}/sitemap-index.xml`);
      if (r.ok) break;
      throw new Error(`HTTP ${r.status}`);
    } catch (e) {
      if (attempt >= 18) {
        console.error(`${base} not reachable: ${e.cause?.code ?? e.message}`);
        process.exit(1);
      }
      console.log(`${base} not reachable yet (${e.cause?.code ?? e.message}), retrying in 10 s…`);
      await new Promise((r) => setTimeout(r, 10_000));
    }
  }
  const urls = [];
  for (const [, sm] of (await text(`${base}/sitemap-index.xml`)).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    // The sitemap carries the configured SITE_URL; fetch it from the site under test.
    const path = new URL(sm).pathname;
    for (const [, u] of (await text(base + path)).matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(base + new URL(u).pathname);
  }
  const bad = [];
  for (const u of urls) {
    const r = await fetch(u, { redirect: "manual" });
    if (r.status !== 200) bad.push(`${u}: ${r.status}`);
  }
  const missing = await fetch(`${base}/esta-pagina-no-existe/`);
  if (missing.status !== 404) bad.push(`unknown URL returned ${missing.status}, expected 404`);
  if (!urls.length) bad.push("sitemap has no URLs");
  if (bad.length) {
    console.error(bad.join("\n"));
    process.exit(1);
  }
  console.log(`OK: ${urls.length} live pages return 200, unknown URLs 404.`);
  process.exit(0);
}

const dist = new URL("../dist/", import.meta.url).pathname;
if (!existsSync(dist)) {
  console.error("dist/ not found: run `pnpm build` first.");
  process.exit(1);
}
const pages = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html")) pages.push(p);
  }
})(dist);

const errors = [];
const exists = (path) => {
  const clean = decodeURI(path.split(/[?#]/)[0]);
  const target = join(dist, clean);
  return existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
};
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  // Share image: must be one we built.
  const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!relative(dist, page).startsWith("404") && (!og || !exists(new URL(og).pathname))) {
    errors.push(`${relative(dist, page)}: og:image ${og ?? "missing"} not built`);
  }
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    if (!exists(href)) errors.push(`${relative(dist, page)}: broken link ${href}`);
  }
}
const sitemap = readdirSync(dist).filter((f) => f.startsWith("sitemap-") && f !== "sitemap-index.xml")
  .map((f) => readFileSync(join(dist, f), "utf8")).join("");
for (const page of pages) {
  const rel = relative(dist, page).replace(/index\.html$/, "");
  if (rel.startsWith("404")) continue;
  if (!sitemap.includes(`/${rel}<`)) errors.push(`${rel || "/"}: missing from sitemap`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${pages.length} pages, internal links, share images and sitemap fine.`);
