import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Prototype: keep out of search engines until launch.
  return { rules: { userAgent: "*", disallow: "/" } };
}
