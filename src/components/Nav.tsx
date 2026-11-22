"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

const links = [
  { label: "WORK", href: "/" },
  { label: "AND?", href: "/play" },
  { label: "ABOUT", href: "/about" },
];

export default function Nav() {
  // Case studies keep the header out at the page margin, where their sidebar
  // and full-bleed hero sit; elsewhere it follows the centred content column.
  const wide = usePathname()?.startsWith("/work/") ?? false;

  return (
    <nav className={styles.nav}>
      <div className={`${styles.inner} ${wide ? styles.wide : ""}`}>
        <Link href="/" className={styles.wordmark}>
          JAIMIE CHUN
        </Link>
        {links.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className={`${styles.link} ${styles.navLink}`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
