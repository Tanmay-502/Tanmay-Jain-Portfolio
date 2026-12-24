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
        gsap.from("[data-hero-line]", { y: 12, opacity: 0, duration: .55, stagger: .07, ease: "power2.out", clearProps: "all" });
      }, root);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <section id="home" ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow} data-hero-line><span className={styles.dot} /> Tanmay Jain / Portfolio</p>
        <h1 id="hero-title" data-hero-line>I build applied<br />AI products.</h1>
        <p className={styles.subline} data-hero-line>CSE (AI &amp; ML) undergraduate. Open to Summer 2027 internships.</p>
        <div className={styles.actions} data-hero-line>
          <a className={styles.primary} href="#work">View work <span aria-hidden="true">↘</span></a>
          <a className={styles.secondary} href="/documents/tanmay-jain-resume.pdf" download>Résumé <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className={styles.portrait}>
        <Image src="/images/hero.webp" alt="Tanmay Jain in a black shirt" fill priority sizes="(max-width: 760px) 100vw, 45vw" />
      </div>
    </section>
  );
}
