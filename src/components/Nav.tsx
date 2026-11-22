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
  // Case studies and About keep the header out at the page margin, where their
  // content sits; the home page has it follow its centred content column.
  const path = usePathname() ?? "";
  const wide = path.startsWith("/work/") || path === "/about";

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
