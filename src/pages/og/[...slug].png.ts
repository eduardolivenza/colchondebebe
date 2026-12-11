import type { APIRoute } from "astro";
import { ogCards, ogSlug, renderOg, type OgCard } from "../../lib/og";

export async function getStaticPaths() {
  return (await ogCards()).map((card) => ({ params: { slug: ogSlug(card.path) }, props: { card } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(new Uint8Array(renderOg((props as { card: OgCard }).card)), { headers: { "Content-Type": "image/png" } });
