import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../data/projects";
import { ProjectVisual } from "../../../components/ProjectVisual";
import home from "../../../components/Home.module.scss";
import styles from "../../../components/CaseStudy.module.scss";
import projectStyles from "../../../components/Projects.module.scss";
import { pageMetadata } from "../../../data/metadata";
import { StructuredData } from "../../../components/StructuredData";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? pageMetadata(`${project.name} case study`, project.summary, `/projects/${project.slug}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const sections = [
    ["01 / Overview", "The problem", project.problem],
    ["02 / Contribution", "My work", project.contribution],
    ["03 / Engineering", "Engineering challenge", project.challenge],
    ["04 / Reflection", "What I learned", project.learning],
    ["05 / Next steps", "Future improvements", project.next],
  ];
  return (
    <main id="main" className={home.page}>
      <div className={styles.casePage}>
        <StructuredData data={{ "@context": "https://schema.org", "@type": project.repository ? "SoftwareSourceCode" : "SoftwareApplication", name: project.name, description: project.summary, ...(project.repository ? { codeRepository: project.repository } : {}) }} />
        <div className={styles.breadcrumb}><Link href="/#work">← Back to Work</Link><span>Project / 0{projects.indexOf(project) + 2}</span></div>
        <section className={styles.intro}>
          <p className={styles.label}>{project.category}</p>
          <h1 className={styles.projectTitle}>{project.name}</h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <div className={styles.introBottom}>
            <p>{project.summary}</p>
            <div className={projectStyles.links}>
              {project.repository && <a className={home.secondary} href={project.repository} target="_blank" rel="noreferrer">GitHub ↗</a>}
              {project.demo && <a className={home.primary} href={project.demo} target="_blank" rel="noreferrer">Open demo ↗</a>}
            </div>
          </div>
        </section>
        <div className={projectStyles.detailVisual}><ProjectVisual kind={project.visual} /></div>
        <p className={styles.visualCaption}>Workflow illustration based on the project description.</p>
        {sections.slice(0, 2).map(([label, title, text]) => (
          <section className={styles.contentSection} key={title}>
            <div><p className={styles.label}>{label}</p><h2>{title}</h2></div>
            <div className={styles.prose}><p>{text}</p></div>
          </section>
        ))}
        <section className={styles.contentSection}>
          <div><p className={styles.label}>Architecture</p><h2>How it works</h2></div>
          <div className={styles.prose}>
            <ul className={projectStyles.detailList}>{project.approach.map((point) => <li key={point}>{point}</li>)}</ul>
            {project.stack.length > 0 && <ul className={home.tags} aria-label="Technologies">{project.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
          </div>
        </section>
        {sections.slice(2).map(([label, title, text]) => (
          <section className={styles.contentSection} key={title}>
            <div><p className={styles.label}>{label}</p><h2>{title}</h2></div>
            <div className={styles.prose}><p>{text}</p></div>
          </section>
        ))}
        <div className={styles.caseEnd}><Link className={home.textLink} href="/#work">← Back to Work</Link></div>
      </div>
    </main>
  );
}
