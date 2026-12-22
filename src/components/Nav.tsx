"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

/* AND? is now a section of the home page rather than its own nav item. */
const links = [
  { label: "WORK", href: "/", match: (p: string) => p === "/" || p.startsWith("/work") },
  { label: "ABOUT", href: "/about", match: (p: string) => p.startsWith("/about") },
];

export default function Nav() {
  const path = usePathname() ?? "/";

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.wordmark}>
          JAIMIE CHUN
        </Link>
        <div className={styles.links}>
          {links.map(({ label, href, match }) => {
            const active = match(path);
            return (
              <Link
                key={label}
                href={href}
                className={`${styles.link} ${active ? styles.active : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {/* The + is always there to hold the brackets' width; it is
                    only coloured in on hover or on the current page. */}
                <span className={styles.bracket} aria-hidden>
                  [ <span className={styles.plus}>+</span> ]
                </span>
                <span className={styles.label}>{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
