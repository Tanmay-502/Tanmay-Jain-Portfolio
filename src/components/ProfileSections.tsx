import Image from "next/image";
import styles from "./Profile.module.scss";
import home from "./Home.module.scss";
import { credentials, profile } from "../data/profile";

export function Experience() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className={styles.heading}>
        <p className={home.eyebrow}>Experience</p>
        <h2 id="experience-title">Experience &amp; Achievements</h2>
      </div>
      <div className={styles.experienceRow}>
        <p className={styles.label}>July – August 2026</p>
        <div>
          <h3>AI &amp; ML Intern</h3>
          <p className={styles.organization}>Bitsquad Software Pvt. Ltd.</p>
          <p className={styles.body}>Worked with Python on AI and machine-learning applications, including data preprocessing, model development and evaluation, and technical documentation. Quill was built during this internship.</p>
        </div>
      </div>
      <div className={styles.credentials}>
        <div><p className={home.eyebrow}>Credentials</p><h3>Certifications &amp; training</h3></div>
        <div className={styles.credentialList}>
          {credentials.map((credential) => (
            <article className={styles.credential} key={credential.title}>
              {"badge" in credential && credential.badge && (
                <Image src={credential.badge} alt="" width={96} height={96} className={styles.badge} />
              )}
              <div>
                <p className={styles.label}>{credential.issuer} / {credential.date}</p>
                <h4>{credential.title}</h4>
                {"link" in credential && credential.link && <a className={styles.smallLink} href={credential.link} target="_blank" rel="noreferrer">Verify credential ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.heading}><p className={home.eyebrow}>Profile</p><h2 id="about-title">About</h2></div>
      <div className={styles.aboutGrid}>
        <div className={styles.aboutPhoto}>
          <Image src="/images/about.webp" alt="Tanmay Jain seated on a stairway in a monochrome portrait" fill sizes="(max-width: 760px) 100vw, 42vw" />
        </div>
        <div className={styles.aboutCopy}>
          <h3>Tanmay Jain</h3>
          <p className={styles.body}>I’m a Computer Science undergraduate specializing in AI and Machine Learning. I’m interested in how intelligent systems retrieve information, use tools, and fit into practical software products.</p>
          <p className={styles.body}>My approach is to understand the problem, build a working solution, evaluate it, and improve it through iteration.</p>
          <div className={styles.education}>
            <p className={styles.label}>Education / 2024–2028</p>
            <h4>B.Tech, Computer Science and Engineering</h4>
            <p className={styles.body}>AI &amp; ML specialization · Amity University Madhya Pradesh, Gwalior</p>
          </div>
        </div>
      </div>
      <div className={styles.skills}>
        <h3>Technical focus</h3>
        <div className={styles.skillGroups}>
          {[
            ["AI & retrieval", "RAG, LangGraph, embeddings, Qdrant, Groq"],
            ["Software", "Python, TypeScript, FastAPI, Next.js"],
            ["Data & infrastructure", "PostgreSQL, Redis, SQLite, Docker"],
          ].map(([title, detail]) => <div key={title}><h4>{title}</h4><p>{detail}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <>
      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <p className={home.eyebrow}>Contact</p>
        <h2 id="contact-title">Let’s connect.</h2>
        <p className={styles.body}>Open to Summer 2027 internships in applied AI and software engineering.</p>
        <div className={styles.contactLinks}>
          <a className={home.primary} href={`mailto:${profile.email}`}>Email me ↗</a>
          <a className={home.secondary} href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className={home.secondary} href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a className={home.secondary} href="/documents/tanmay-jain-resume.pdf" download>Résumé ↓</a>
        </div>
      </section>
      <footer className={home.footer}>Tanmay Jain <a href="#home">Back to top ↑</a></footer>
    </>
  );
}
