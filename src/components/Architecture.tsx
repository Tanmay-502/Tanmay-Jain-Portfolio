"use client";

import { useState } from "react";
import { quillSource, stages } from "../data/quill";
import styles from "./CaseStudy.module.scss";

export function Architecture() {
  const [selected, setSelected] = useState(stages[0].id);
  const stage = stages.find((item) => item.id === selected)!;
  return (
    <div className={styles.architecture}>
      <div className={styles.archHeader}>
        <span>System architecture</span><span>Select a stage</span>
      </div>
      {(["Indexing", "Question flow"] as const).map((group) => (
        <div key={group} className={styles.flowGroup}>
          <p className={styles.label}>{group}</p>
          <div className={styles.flow}>
            {stages.filter((item) => item.group === group).map((item, index) => (
              <div className={styles.flowItem} key={item.id}>
                {index > 0 && <span className={styles.arrow} aria-hidden="true">→</span>}
                <button type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>
                  {item.title}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className={styles.stageDetail} aria-live="polite">
        <p className={styles.label}>Selected stage</p>
        <h3>{stage.title}</h3>
        <p>{stage.description}</p>
        <a href={quillSource + stage.file} target="_blank" rel="noreferrer">View source module ↗</a>
      </div>
    </div>
  );
}
