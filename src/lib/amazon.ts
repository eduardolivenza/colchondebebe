// Amazon.es links. Product pages (/dp/ASIN) or search results (/s?k=…), both allowed
// as Associates links. The tag is added only once the account is joined
// (data/amazon.yaml). Used at build time and in the browser (quiz), so no astro: imports.

export interface AmazonConfig {
  joined: boolean;
  tag?: string;
}

const BASE = "https://www.amazon.es";

export function amazonUrl(target: { asin?: string; search?: string }, cfg: AmazonConfig): string {
  const u = target.asin ? new URL(`/dp/${target.asin}`, BASE) : new URL("/s", BASE);
  if (!target.asin) u.searchParams.set("k", target.search ?? "");
  if (cfg.joined && cfg.tag) u.searchParams.set("tag", cfg.tag);
  return u.toString();
}

/** rel for every Amazon link: paid link (Google) and no referrer leaks beyond Amazon. */
export const amazonRel = "sponsored nofollow noopener";
