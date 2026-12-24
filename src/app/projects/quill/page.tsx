import type { Metadata } from "next";
import Link from "next/link";
import { Architecture } from "../../../components/Architecture";
import { quillRepository, quillSource } from "../../../data/quill";
import home from "../../../components/Home.module.scss";
import styles from "../../../components/CaseStudy.module.scss";

export const metadata: Metadata = {
  title: "Quill case study",
  description: "A code-grounded look at Quill, a multi-agent RAG document Q&A platform built during Tanmay Jain’s Bitsquad internship.",
};

export default function QuillPage() {
  return (
    <main id="main" className={home.page}>
      <div className={styles.casePage}>
        <div className={styles.breadcrumb}><Link href="/#work">← Back to Work</Link><span>Project / 01</span></div>
        <section className={styles.intro}>
          <p className={styles.label}>Applied AI · RAG · Full-stack</p>
          <h1>Quill</h1>
          <p className={styles.subtitle}>Multi-agent RAG document Q&amp;A platform.</p>
          <div className={styles.introBottom}>
            <p>Built during my AI &amp; ML internship at Bitsquad Software Pvt. Ltd.</p>
            <a className={home.primary} href={quillRepository} target="_blank" rel="noreferrer">View GitHub repository <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className={styles.contentSection}>
          <div><p className={styles.label}>01 / Overview</p><h2>The problem</h2></div>
          <div className={styles.prose}>
            <p>Finding an answer across documents can mean searching through pages and checking where information came from. Quill lets people ask questions in natural language and trace answers back to their source pages.</p>
            <p>The platform also supports summaries, quizzes, and responses in a chosen language.</p>
          </div>
        </section>
        <section className={styles.contentSection}>
          <div><p className={styles.label}>02 / Contribution</p><h2>My work</h2></div>
          <div className={styles.prose}>
            <p>I worked on Quill during my Bitsquad internship, including its retrieval layer. The implementation combines document chunk embeddings with keyword reranking and source citations.</p>
            <ul className={home.tags} aria-label="Technologies">
              {["Next.js", "TypeScript", "FastAPI", "Python", "Qdrant", "Groq", "PostgreSQL", "Redis"].map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
        </section>
        <section className={styles.archSection}>
          <p className={styles.label}>03 / Implementation</p>
          <h2>Architecture</h2>
          <p className={styles.archIntro}>The stages below follow the repository’s ingestion, retrieval, reasoning, citation, and persistence code.</p>
          <Architecture />
          <a className={home.textLink} href={quillSource + "backend/api/main.py"} target="_blank" rel="noreferrer">View API orchestration ↗</a>
        </section>
        <div className={styles.caseEnd}><Link className={home.textLink} href="/#work">← Back to Work</Link></div>
      </div>
    </main>
  );
}
