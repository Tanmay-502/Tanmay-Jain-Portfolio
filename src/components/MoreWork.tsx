import Link from "next/link";
import { projects } from "../data/projects";
import { ProjectVisual } from "./ProjectVisual";
import styles from "./Projects.module.scss";
import home from "./Home.module.scss";

export function MoreWork() {
  return (
    <div className={styles.moreWork}>
      {projects.map((project, index) => (
        <article className={styles.projectRow} key={project.slug}>
          <ProjectVisual kind={project.visual} />
          <div className={styles.projectCopy}>
            <p className={home.eyebrow}>0{index + 2} / {project.category}</p>
            <h3>{project.name}</h3>
            <p className={styles.projectSummary}>{project.summary}</p>
            <Link href={`/projects/${project.slug}`} className={home.textLink} aria-label={`View ${project.name} case study`}>View case study <span aria-hidden="true">↗</span></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
