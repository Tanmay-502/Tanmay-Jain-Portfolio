export const profile = {
  name: "Tanmay Jain",
  email: "jaintanmay502@gmail.com",
  github: "https://github.com/Tanmay-502",
  linkedin: "https://www.linkedin.com/in/tanmay-jain09",
  introduction: "CSE (AI & ML) undergraduate. Open to Summer 2027 internships.",
};

// Titles and dates transcribed from the supplied certificates.
export const credentials = [
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle University", date: "August 2026", badge: "/images/oracle-agentic.webp",
  },
  {
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle University", date: "August 2026", badge: "/images/oracle-oci.webp",
  },
  {
    title: "Crash Course on Python",
    issuer: "Google · Coursera", date: "June 2026",
    link: "https://coursera.org/verify/GEUW8FA55NKT",
  },
  {
    title: "Octave Machine Learning Training – Intermediate to Advanced",
    issuer: "Infosys Springboard", date: "June 2026",
  },
];

// Set only after the final public domain is known.
export function siteOrigin(): string | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.origin : undefined;
  } catch {
    return undefined;
  }
}
