import type { MetadataRoute } from "next";
import { siteOrigin } from "../data/profile";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/preview.html" },
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}
