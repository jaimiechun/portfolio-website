"use client";

import { useEffect, useState } from "react";
import styles from "./Dateline.module.css";

/* A four-leaf clover in keyboard characters: four hearts with their points
   meeting at the centre, then a stem. Every row is mirrored column for column,
   so it only holds together in a monospace face. */
const ROWS = [
  "      _  _",
  "     ( \\/ )",
  " _    \\  /    _",
  "( `-.  \\/  .-' )",
  " )   >(  )<   (",
  "(_.-'  /\\  `-._)",
  "      /  \\",
  "     (_/\\_)",
  "        \\",
  "         \\",
];

type Part = "top" | "right" | "bottom" | "left" | "base";

/** Which part of the clover the character at (row, col) belongs to. The base
 *  is the centre ring and the stem, which stay put while the leaves cycle. */
function partAt(row: number, col: number): Part {
  if (row <= 1) return "top";
  if (row === 2) return col <= 1 ? "left" : col >= 14 ? "right" : "top";
  if (row === 3) return col <= 4 ? "left" : col >= 11 ? "right" : "top";
  if (row === 4) return col <= 5 ? "left" : col >= 10 ? "right" : "base";
  if (row === 5) return col <= 4 ? "left" : col >= 11 ? "right" : "bottom";
  if (row <= 7) return "bottom";
  return "base";
}

/** The drawing with everything but one part blanked out, so the layers can be
 *  stacked exactly on top of each other and animated separately. */
function layer(part: Part) {
  return ROWS.map((line, row) =>
    [...line].map((ch, col) => (partAt(row, col) === part ? ch : " ")).join("").trimEnd()
  ).join("\n");
}

const BASE = layer("base");
/* Clockwise from the top: the order the leaves appear in. */
const LEAVES = (["top", "right", "bottom", "left"] as const).map((part) => ({
  part,
  art: layer(part),
}));

/* Chicago wall-clock time, whatever the visitor's own time zone. hourCycle h23
   rather than hour12: false, which some engines render as "24:05:00" just
   after midnight. */
const format = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

/**
 * A newspaper-style dateline with a live clock: "CHICAGO, IL 15:32:09".
 *
 * The time is only known in the browser, so the server renders a same-width
 * placeholder and the clock fills in after mount — rendering a time on the
 * server would never match the client's and would trip a hydration error.
 */
/** The clover on its own, drawn large as an illustration rather than tucked
 *  beside the dateline. Size it with font-size on the className. */
export function Clover({ className }: { className?: string }) {
  return (
    <span className={`${styles.art} ${styles.big} ${className ?? ""}`} aria-hidden>
      {BASE}
      {LEAVES.map(({ part, art }) => (
        <span key={part} className={`${styles.leaf} ${styles[part]}`}>
          {art}
        </span>
      ))}
    </span>
  );
}

export default function Dateline({
  className,
  clover = true,
}: {
  className?: string;
  /** Draw the small clover beside the time. */
  clover?: boolean;
}) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    // Re-arm on each second boundary rather than a bare 1000ms interval, which
    // drifts and would occasionally skip or repeat a second.
    const tick = () => {
      setTime(format.format(new Date()));
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    tick();

    return () => clearTimeout(timer);
  }, []);

  return (
    <p className={className}>
      <span className={styles.text}>
        CHICAGO, IL{" "}
        <time suppressHydrationWarning>{time ?? "--:--:--"}</time>
      </span>
      {clover && (
        <span className={styles.clover} aria-hidden>
          <span className={styles.art}>
            {BASE}
            {LEAVES.map(({ part, art }) => (
              <span key={part} className={`${styles.leaf} ${styles[part]}`}>
                {art}
              </span>
            ))}
          </span>
        </span>
      )}
    </p>
  );
}
