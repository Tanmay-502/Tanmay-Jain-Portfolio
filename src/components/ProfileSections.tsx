import Image from "next/image";
import styles from "./Profile.module.scss";
import home from "./Home.module.scss";
import { credentials, education, experience, leadership, milestones, profile, skillGroups } from "../data/profile";

export function Experience() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className={styles.heading}>
        <p className={home.eyebrow}>05 / Professional experience</p>
        <h2 id="experience-title">Experience</h2>
      </div>
      <article className={styles.experienceCard}>
        <div>
          <p className={styles.label}>{experience.period}</p>
          <h3>{experience.role}</h3>
          <p className={styles.organization}>{experience.organization}</p>
          <p className={styles.body}>{experience.location} · {experience.duration}</p>
        </div>
        <div>
          <p className={styles.body}>Worked with Python on AI and machine-learning applications, including data preprocessing, model development and evaluation, team collaboration, and technical documentation. Built Quill during the internship.</p>
          <div className={styles.documentLinks}>
            <a className={home.textLink} href={experience.certificate} target="_blank" rel="noreferrer">View Internship Certificate ↗</a>
            <a className={styles.smallLink} href={experience.certificate} download>Download PDF ↓</a>
          </div>
        </div>
      </article>
      <div id="leadership" className={styles.subsection}>
        <p className={home.eyebrow}>Leadership &amp; community</p>
        <article className={styles.leadershipCard}>
          <figure className={styles.cardFigure}>
            <div className={styles.cardImage}>
              <Image src={leadership.image} alt="Cropped detail of Tanmay Jain’s CampusCrew ambassador card" fill sizes="(max-width: 760px) 100vw, 45vw" />
            </div>
            <figcaption>Detail from the supplied ambassador card</figcaption>
          </figure>
          <div>
            <p className={styles.label}><span className={styles.statusDot} /> {leadership.status}</p>
            <h3>{leadership.role}</h3>
            <p className={styles.organization}>{leadership.organization}</p>
            <p className={styles.body}>{leadership.description}</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function AchievementsAndCertifications() {
  return (
    <section className={styles.section} aria-label="Achievements and certifications">
      <div className={styles.milestones}>
        <p className={home.eyebrow}>Achievements</p>
        <h2>Milestones</h2>
        {milestones.map(item => (
          <article className={styles.milestone} key={item.title}>
            <div><h3>{item.title}</h3><p className={styles.body}>{item.context}</p></div>
            <a className={styles.smallLink} href={item.link}>{item.label} ↗</a>
          </article>
        ))}
      </div>
      <div className={styles.credentials}>
        <div><p className={home.eyebrow}>Credentials</p><h2>Certifications &amp; training</h2></div>
        <div className={styles.credentialList}>
          {credentials.map((credential) => (
            <article className={styles.credential} key={credential.title}>
              {"badge" in credential && credential.badge && (
                <Image src={credential.badge} alt="" width={96} height={96} className={styles.badge} />
              )}
              <div>
                <p className={styles.label}>{credential.issuer} / {credential.date}</p>
                <h3>{credential.title}</h3>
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
      <div className={styles.heading}><p className={home.eyebrow}>02 / Introduction</p><h2 id="about-title">Who I am</h2></div>
      <div className={styles.aboutGrid}>
        <div className={styles.aboutPhoto}>
          <Image src="/images/about.webp" alt="Tanmay Jain seated on a stairway in a monochrome portrait" fill sizes="(max-width: 760px) 100vw, 40vw" />
        </div>
        <div className={styles.aboutCopy}>
          <h3>Curiosity into useful systems.</h3>
          <p className={styles.body}>I’m a Computer Science undergraduate interested in how intelligent systems retrieve information, use tools, and fit into practical software products.</p>
          <p className={styles.body}>I start by understanding the problem, build a working solution, and use evaluation and iteration to improve it.</p>
          <div className={styles.education}>
            <p className={styles.label}>Education / {education.period}</p>
            <h4>{education.degree}</h4>
            <p className={styles.body}>{education.specialization}<br />{education.institution}</p>
            <p className={styles.label}>CGPA {education.cgpa}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TechnicalFocus() {
  return (
    <section id="technical-focus" className={styles.section} aria-labelledby="focus-title">
      <div className={styles.heading}><p className={home.eyebrow}>06 / Technical focus</p><h2 id="focus-title">What I work with</h2></div>
      <p className={styles.body}>A working toolkit across programming, applied AI, and product development.</p>
      <div className={styles.skillGroups}>
        {skillGroups.map(([title, detail]) => <div key={title}><h3>{title}</h3><p>{detail}</p></div>)}
      </div>
    </section>
  );
}

export function EngineeringJourney() {
  const steps = [
    ["Frame the problem", "Start with the people and the workflow. Define what a useful result should look like."],
    ["Build the system", "Connect the interface, application logic, and data around a clear flow."],
    ["Evaluate & iterate", "Review outputs and edge cases, document decisions, and refine the experience."],
  ];
  return (
    <section id="engineering" className={styles.section} aria-labelledby="engineering-title">
      <div className={styles.heading}><p className={home.eyebrow}>04 / Engineering journey</p><h2 id="engineering-title">How I build</h2></div>
      <ol className={styles.journey}>
        {steps.map(([title, detail], index) => <li key={title}><span className={styles.label}>0{index + 1}</span><h3>{title}</h3><p className={styles.body}>{detail}</p></li>)}
      </ol>
    </section>
  );
}

export function Contact() {
  return (
    <>
      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <p className={home.eyebrow}>07 / Contact</p>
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
