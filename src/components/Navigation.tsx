"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./Navigation.module.scss";

const items = [
  ["Home", "home"],
  ["About", "about"],
  ["Work", "work"],
  ["Experience", "experience"],
  ["Competitions", "hackathons"],
  ["Skills", "technical-focus"],
  ["Contact", "contact"],
] as const;

export function Navigation() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const currentActive = pathname === "/" ? active : "work";

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      const threshold = Math.max(110, window.innerHeight * .25);
      let current = "home";
      for (const [, id] of items) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) current = id;
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("hashchange", update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/#home" className={styles.name} onClick={() => setOpen(false)}>Tanmay Jain</Link>
        <button className={styles.toggle} type="button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-navigation" aria-label="Main navigation" className={`${styles.nav} ${open ? styles.open : ""}`}>
          {items.map(([label, id]) => (
            <Link key={id} href={`/#${id}`} className={currentActive === id ? styles.active : undefined}
              aria-current={currentActive === id ? "location" : undefined}
              onClick={() => { setActive(id); setOpen(false); }}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
