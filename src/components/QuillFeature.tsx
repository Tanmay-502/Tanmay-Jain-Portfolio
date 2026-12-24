import Link from "next/link";
import styles from "./Home.module.scss";
import { MoreWork } from "./MoreWork";

export function QuillFeature() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>Selected project</p><h2 id="work-title">Work</h2></div>
        <span className={styles.index}>04 projects</span>
      </div>
      <article className={styles.feature}>
        <div className={styles.diagramArt} aria-label="Illustration of Quill's document indexing and question flow">
          <div className={styles.artTop}><span>QUILL</span><span>System overview</span></div>
          <div className={styles.artFlow}>
            <div className={styles.artRow}><span>Document</span><i aria-hidden="true">→</i><span>Chunk &amp; embed</span><i aria-hidden="true">→</i><span>Qdrant</span></div>
            <div className={styles.artRow}><span>Question</span><i aria-hidden="true">→</i><span>Retrieve &amp; reason</span><i aria-hidden="true">→</i><span>Cited answer</span></div>
          </div>
          <div className={styles.artBottom}>Code-derived architecture</div>
        </div>
        <div className={styles.featureCopy}>
          <p className={styles.eyebrow}>01 / Featured project</p>
          <h3>Quill</h3>
          <p className={styles.featureLead}>Multi-agent RAG document Q&amp;A platform.</p>
          <p>Built during my AI &amp; ML internship at Bitsquad Software Pvt. Ltd.</p>
          <ul className={styles.tags} aria-label="Technologies">
            {["Qdrant", "FastAPI", "Next.js", "Groq"].map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <Link className={styles.textLink} href="/projects/quill" aria-label="View Quill case study">View case study <span aria-hidden="true">↗</span></Link>
        </div>
      </article>
      <MoreWork />
    </section>
  );
}
