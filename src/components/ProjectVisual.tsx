import type { Project } from "../data/projects";
import styles from "./Projects.module.scss";

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  if (kind === "leo") {
    const waves = Array.from({ length: 17 }, (_, row) =>
      Array.from({ length: 121 }, (_, i) => {
        const x = i * 5;
        const envelope = Math.sin(Math.PI * i / 120) ** 2;
        const y = 130 + (row - 8) * 3 + Math.sin(i * .12 + row * .23) * 38 * envelope;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(" ")
    );
    return (
      <div className={`${styles.visual} ${styles.leo}`} role="img" aria-label="Illustration of a local voice signal">
        <div className={styles.visualLabel}>Leo / Local voice</div>
        <svg viewBox="0 0 600 260" aria-hidden="true" className={styles.wave}>
          {waves.map((d, i) => <path key={i} d={d} fill="none" stroke="#00d9ff" strokeOpacity={i % 4 === 0 ? .95 : .35} strokeWidth="1.2" />)}
        </svg>
        <div className={styles.visualLabel}>Ollama · SQLite</div>
      </div>
    );
  }
  if (kind === "examsaarthi") {
    return (
      <div className={`${styles.visual} ${styles.exam}`} role="img" aria-label="Illustration of voice and keyboard input options">
        <div className={styles.visualLabel}>ExamSaarthi / Interaction</div>
        <div className={styles.inputModes}>
          <div><span aria-hidden="true" className={styles.voiceBars}>▂ ▅ ▇ ▃ ▆ ▂</span><strong>Voice</strong></div>
          <div><span aria-hidden="true" className={styles.keys}>▱ ▱ ▱ ▱ ▱</span><strong>Keyboard</strong></div>
        </div>
        <div className={styles.visualLabel}>Practice &amp; examination</div>
      </div>
    );
  }
  return (
    <div className={`${styles.visual} ${styles.vasool}`} role="img" aria-label="Illustration of the payment recovery review workflow">
      <div className={styles.visualLabel}>Vasool / Recovery workflow</div>
      <div className={styles.recoveryFlow}>
        {["Diagnose", "Recommend", "Policy check", "Review"].map((step, i) => (
          <div key={step}><span>0{i + 1}</span><strong>{step}</strong></div>
        ))}
      </div>
      <div className={styles.visualLabel}>Test Mode prototype</div>
    </div>
  );
}
