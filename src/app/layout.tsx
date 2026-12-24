import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.scss";
import { Navigation } from "../components/Navigation";
import { profile, siteOrigin } from "../data/profile";

export const metadata: Metadata = {
  ...(siteOrigin() ? { metadataBase: new URL(siteOrigin()!) } : {}),
  title: {
    default: "Tanmay Jain — Applied AI & Software Engineering",
    template: "%s — Tanmay Jain",
  },
  description: "Tanmay Jain is a CSE (AI & ML) undergraduate building applied AI products and seeking Summer 2027 internships.",
  openGraph: {
    title: "Tanmay Jain — Applied AI & Software Engineering",
    description: "Applied AI products, engineering projects, and experience.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    description: profile.introduction,
    sameAs: [profile.github, profile.linkedin],
    ...(siteOrigin() ? { url: siteOrigin() } : {}),
  };
  return (
    <html lang="en">
      <body>
        <a className="skipLink" href="#main">Skip to content</a>
        <Navigation />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
