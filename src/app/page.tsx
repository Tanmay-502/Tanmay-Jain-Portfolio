import { Hero } from "../components/Hero";
import { QuillFeature } from "../components/QuillFeature";
import { Experience, AchievementsAndCertifications, About, EngineeringJourney, TechnicalFocus, Contact } from "../components/ProfileSections";
import { Hackathons } from "../components/Hackathons";
import styles from "../components/Home.module.scss";

export default function HomePage() {
  return (
    <main id="main" className={styles.page}>
      <Hero />
      <About />
      <QuillFeature />
      <EngineeringJourney />
      <Experience />
      <Hackathons />
      <AchievementsAndCertifications />
      <TechnicalFocus />
      <Contact />
    </main>
  );
}
