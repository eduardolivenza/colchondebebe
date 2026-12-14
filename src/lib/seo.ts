// schema.org structured data (JSON-LD), passed to Base as `jsonLd`.
// Never add Product, AggregateRating or Review: we have no prices or reviews (docs/AMAZON.md).
import { SITE_NAME } from "./content/site";

export interface Faq {
  q: string;
  a: string;
}

export const organization = (site: URL) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: site.href,
  logo: new URL("/favicon.svg", site).href,
});

export const website = (site: URL) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: site.href,
  inLanguage: "es-ES",
});

/** Breadcrumbs; the last item is the current page (no URL). */
export function breadcrumbs(site: URL, items: { name: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Inicio", href: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.href ? { item: new URL(it.href, site).href } : {}),
    })),
  };
}

export const faqPage = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const itemList = (site: URL, name: string, items: { name: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: new URL(it.href, site).href })),
});
