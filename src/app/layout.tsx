import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.scss";
import { Navigation } from "../components/Navigation";
import { StructuredData } from "../components/StructuredData";
import { education, profile, siteOrigin } from "../data/profile";
import { pageMetadata } from "../data/metadata";

export const metadata: Metadata = {
  ...(siteOrigin() ? { metadataBase: new URL(siteOrigin()!) } : {}),
  ...pageMetadata("Tanmay Jain — Applied AI & Software Engineering", "Tanmay Jain is a CSE (AI & ML) undergraduate building applied AI products and seeking Summer 2027 internships.", "/"),
  title: {
    default: "Tanmay Jain — Applied AI & Software Engineering",
    template: "%s — Tanmay Jain",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    description: profile.introduction,
    affiliation: { "@type": "EducationalOrganization", name: education.institution },
    sameAs: [profile.github, profile.linkedin],
    ...(siteOrigin() ? { url: siteOrigin() } : {}),
  };
  return (
    <html lang="en">
      <body>
        <a className="skipLink" href="#main">Skip to content</a>
        <Navigation />
        {children}
        <StructuredData data={person} />
        <StructuredData data={{ "@context": "https://schema.org", "@type": "WebSite", name: "Tanmay Jain Portfolio", ...(siteOrigin() ? { url: siteOrigin() } : {}) }} />
      </body>
    </html>
  );
}
