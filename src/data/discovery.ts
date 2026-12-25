import { credentials, education, experience, leadership, profile, siteOrigin, skillGroups } from "./profile";
import { projects } from "./projects";
import { quillRepository } from "./quill";
import { hackathons, statusLabels } from "./hackathons";

export function discoveryText(full: boolean) {
  const origin = siteOrigin();
  const path = (value: string) => origin ? origin + value : value;
  const lines = [
    `# ${profile.name}`, "", profile.introduction, "",
    "## Education",
    `${education.degree}, ${education.specialization}, ${education.institution}, ${education.period}. CGPA ${education.cgpa}.`, "",
    "## Experience",
    `${experience.role}, ${experience.organization}, ${experience.location}, ${experience.period}.`,
    `Certificate: ${path(experience.certificate)}`, "",
    "## Leadership",
    `${leadership.role}, ${leadership.organization}. ${leadership.description}`, "",
    "## Projects",
    `- [Quill](${path("/projects/quill")}) — Multi-agent multilingual document Q&A with citations. [Repository](${quillRepository})`,
    ...projects.map(p => `- [${p.name}](${path(`/projects/${p.slug}`)}) — ${p.summary}${p.repository ? ` [Repository](${p.repository})` : ""}`),
    "", "## Hackathons & Competitions",
    ...hackathons.map(event => `- ${event.name} — ${statusLabels[event.status]}. ${event.organization}${event.date ? `, ${event.date}` : ""}. ${event.description}${event.project ? ` Project: ${event.project}.` : ""}${event.team ? ` Team: ${event.team}.` : ""}${event.certificate ? ` Certificate: ${path(event.certificate)}.` : ""}${event.repository ? ` Repository: ${event.repository}.` : ""}`),
    "", "## Certifications",
    ...credentials.map(c => `- ${c.title}, ${c.issuer}, ${c.date}`),
  ];
  if (full) {
    lines.push("", "## Quill architecture", "Document ingestion and chunking feed Qdrant. Retrieval and reasoning produce answers with source citations. PostgreSQL stores history and Redis caches repeated requests.", "My work included the retrieval layer, combining document embeddings with keyword reranking.");
    for (const p of projects) {
      lines.push("", `## ${p.name} details`, p.problem, p.contribution, ...p.approach.map(item => `- ${item}`), `Challenge: ${p.challenge}`, `Learning: ${p.learning}`, `Next: ${p.next}`);
    }
    lines.push("", "## Technical focus", ...skillGroups.map(([name, details]) => `- ${name}: ${details}`));
  }
  lines.push("", "## Contact", `- Email: ${profile.email}`, `- GitHub: ${profile.github}`, `- LinkedIn: ${profile.linkedin}`, "");
  return lines.join("\n");
}
