import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Prototype: keep out of search engines until launch.
  return { rules: { userAgent: "*", disallow: "/" } };
}
