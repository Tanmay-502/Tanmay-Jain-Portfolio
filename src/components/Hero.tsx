"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Home.module.scss";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from("[data-hero-line]", { y: 8, duration: .45, stagger: .04, ease: "power2.out", clearProps: "all" });
      }, root);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <section id="home" ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow} data-hero-line><span className={styles.dot} /> The Human Signal / 01</p>
        <h1 id="hero-title" data-hero-line>Tanmay<br />Jain<span className={styles.heroPeriod}>.</span></h1>
        <p className={styles.heroLead} data-hero-line>I build applied AI products.</p>
        <p className={styles.subline} data-hero-line>Computer Science and Engineering · Artificial Intelligence and Machine Learning</p>
        <p className={styles.availability} data-hero-line><span /> Open to Summer 2027 internships</p>
        <div className={styles.actions} data-hero-line>
          <a className={styles.primary} href="#work">View work <span aria-hidden="true">↘</span></a>
          <a className={styles.secondary} href="/documents/tanmay-jain-resume.pdf" download>Résumé <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <figure className={styles.heroFigure}>
        <div className={styles.portrait}>
          <Image src="/images/hero.webp" alt="Tanmay Jain in a black shirt" fill priority sizes="(max-width: 760px) 100vw, 45vw" />
        </div>
        <figcaption className={styles.portraitCaption}><span>Portrait / Tanmay Jain</span><span>CSE / AI &amp; ML</span></figcaption>
      </figure>
      <div className={styles.heroFoot}><span>Applied AI · Generative AI · Agentic AI · Software Engineering</span><a href="#about">Continue reading ↓</a></div>
    </section>
  );
}
