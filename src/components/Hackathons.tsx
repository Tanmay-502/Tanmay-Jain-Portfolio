import { hackathons, statusLabels, type Competition } from "../data/hackathons";
import home from "./Home.module.scss";
import styles from "./Hackathons.module.scss";

function CompetitionEntry({ event, index }: { event: Competition; index: number }) {
  return (
    <li className={styles.entry}>
      <article className={styles.card} aria-labelledby={`${event.id}-title`}>
        <div className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
        <div className={styles.content}>
          <p className={styles.meta}>{event.category}{event.date && <> <span aria-hidden="true">/</span> {event.date}</>}</p>
          <h3 id={`${event.id}-title`}>{event.name}</h3>
          <p className={styles.organization}>{event.organizationLabel ?? "Organizer"} · {event.organization}</p>
          <p className={styles.description}>{event.description}</p>
          {(event.project || event.team) && (
            <dl className={styles.details}>
              {event.project && <div><dt>Project</dt><dd>{event.project}</dd></div>}
              {event.team && <div><dt>Team</dt><dd>{event.team}</dd></div>}
            </dl>
          )}
        </div>
        <div className={styles.evidence}>
          <p className={`${styles.status} ${event.status === "excellence" ? styles.excellence : ""}`}>{statusLabels[event.status]}</p>
          {event.certificate && (
            <div className={styles.actions}>
              <a href={event.certificate} target="_blank" rel="noreferrer" aria-label={`View certificate for ${event.name}`}>View certificate ↗</a>
              <a href={event.certificate} download aria-label={`Download PDF for ${event.name}`}>Download PDF ↓</a>
            </div>
          )}
          {event.repository && <a className={styles.repo} href={event.repository} target="_blank" rel="noreferrer">Project repository ↗</a>}
        </div>
      </article>
    </li>
  );
}

export function Hackathons() {
  return (
    <section id="hackathons" className={styles.section} aria-labelledby="hackathons-title">
      <div className={styles.heading}>
        <div>
          <p className={home.eyebrow}>Competitive journey</p>
          <h2 id="hackathons-title">Hackathons &amp; Competitions</h2>
        </div>
        <p className={styles.count}>{String(hackathons.length).padStart(2, "0")} entries</p>
      </div>
      <p className={styles.subtitle}>Learning through challenges. Building under constraints. Growing through competition.</p>
      <ol className={styles.list}>
        {hackathons.map((event, index) => <CompetitionEntry key={event.id} event={event} index={index} />)}
      </ol>
    </section>
  );
}
