import type { Metadata } from "next";
import { siteOrigin } from "./profile";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const origin = siteOrigin();
  const image = origin ? `${origin}/images/portfolio-share.jpg` : undefined;
  return {
    title,
    description,
    ...(origin ? { alternates: { canonical: origin + path } } : {}),
    openGraph: {
      title,
      description,
      type: "website",
      ...(origin ? { url: origin + path } : {}),
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: "Tanmay Jain — Applied AI and Software Engineering" }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}
