import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const routes = ["", "/timeline", "/themes", "/people", "/places", "/sources-research", "/archive", "/search"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${BASE}${r}` }));
}
