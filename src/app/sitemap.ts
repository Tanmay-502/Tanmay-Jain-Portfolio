import type { MetadataRoute } from "next";
import { siteOrigin } from "../data/profile";
import { projects } from "../data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  return ["/", "/projects/quill", ...projects.map(p => `/projects/${p.slug}`)]
    .map(path => ({ url: origin + path }));
}
