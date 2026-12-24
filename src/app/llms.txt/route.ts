import { credentials, profile, siteOrigin } from "../../data/profile";
import { projects } from "../../data/projects";

export const dynamic = "force-static";

export function GET() {
  const origin = siteOrigin() ?? "";
  const content = [
    `# ${profile.name}`,
    "",
    profile.introduction,
    "",
    "## Education",
    "B.Tech Computer Science and Engineering, AI & ML, Amity University Madhya Pradesh, 2024–2028.",
    "",
    "## Experience",
    "AI & ML Intern, Bitsquad Software Pvt. Ltd., July–August 2026.",
    "",
    "## Projects",
    `- [Quill](${origin}/projects/quill) — Multi-agent RAG document Q&A platform. [Repository](https://github.com/Tanmay-502/Quill)`,
    ...projects.map(p => `- [${p.name}](${origin}/projects/${p.slug}) — ${p.summary}`),
    "",
    "## Credentials",
    ...credentials.map(c => `- ${c.title}, ${c.issuer}, ${c.date}`),
    "",
    "## Contact",
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    "",
  ].join("\n");
  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
