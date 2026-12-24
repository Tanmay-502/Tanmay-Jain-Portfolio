import { Hero } from "../components/Hero";
import { QuillFeature } from "../components/QuillFeature";
import { Experience, About, Contact } from "../components/ProfileSections";
import styles from "../components/Home.module.scss";

export default function HomePage() {
  return (
    <main id="main" className={styles.page}>
      <Hero />
      <QuillFeature />
      <Experience />
      <About />
      <Contact />
    </main>
  );
}
