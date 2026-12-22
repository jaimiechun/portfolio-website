"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./Footer.module.css";

const GREETING = "> HELLO WORLD.";
/* One colour per character, from the frame; spaces stay white. */
const GREETING_COLORS = [
  "#aebd43", "#fff",
  "#fb598b", "#da3800", "#a0d4f7", "#afbe47", "#fb598b", "#fff",
  "#ff3e00", "#97dbe4", "#aebd43", "#fb598b", "#da3800", "#a0d4f7",
];
const STEP_MS = 110;

/* Chicago wall-clock time, whatever the visitor's own time zone. */
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

type FooterLink = { label: string; href?: string; external?: boolean };

const navigation: FooterLink[] = [
  { label: "WORK", href: "/" },
  { label: "AND?", href: "/#and" },
  { label: "ABOUT", href: "/about" },
];

/* LinkedIn and the resume have no destination yet, so they render as plain
   text until one is added here. */
const connect: FooterLink[] = [
  { label: "EMAIL", href: "mailto:jaimiechun78@gmail.com", external: true },
  { label: "LINKEDIN" },
  { label: "GITHUB", href: "https://github.com/jaimiechun", external: true },
  { label: "RESUME" },
];

function Column({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className={styles.column}>
      <p className={styles.colHead}>{title}</p>
      <ul className={styles.colList}>
        {links.map((l) => (
          <li key={l.label}>
            {!l.href ? (
              <span className={styles.colItem}>{l.label}</span>
            ) : l.external ? (
              <a
                className={`${styles.colItem} ${styles.colLink}`}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {l.label}
              </a>
            ) : (
              <Link className={`${styles.colItem} ${styles.colLink}`} href={l.href}>
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Black footer from Figma portfolio-v3 (y=1779, 455 tall). "> HELLO WORLD."
 * types itself out behind a blinking caret once the footer scrolls into view,
 * over a live Chicago clock; the Navigation and Connect columns sit right.
 */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState<string | null>(null);

  // Start typing when the footer is in view (all at once without motion).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (reduced) setCount(GREETING.length);
        else setStarted(true);
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || count >= GREETING.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 300 : STEP_MS);
    return () => clearTimeout(t);
  }, [started, count]);

  // The clock is only known in the browser; tick on each second boundary.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setTime(clock.format(new Date()));
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, []);

  const typing = started && count < GREETING.length;

  return (
    <footer ref={ref} className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.hello} aria-label={GREETING}>
          <span aria-hidden>
            {[...GREETING.slice(0, count)].map((ch, i) => (
              <span key={i} style={{ color: GREETING_COLORS[i] }}>
                {ch}
              </span>
            ))}
          </span>
          {/* Solid while typing, blinking once the line is done. */}
          <span className={`${styles.caret} ${typing ? styles.solid : ""}`} aria-hidden />
        </p>
        <p className={styles.clock}>
          CHICAGO <time suppressHydrationWarning>{time ?? "--:--:--"}</time>
        </p>

        <div className={styles.columns}>
          <Column title="NAVIGATION" links={navigation} />
          <Column title="CONNECT" links={connect} />
        </div>
      </div>
    </footer>
  );
}
