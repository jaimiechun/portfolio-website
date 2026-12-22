"use client";

import { useState } from "react";
import styles from "./AndSection.module.css";

type Filter = "all" | "writing" | "design";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "writing", label: "WRITING" },
  { id: "design", label: "DESIGN PLAYGROUND" },
];

const journalism = [
  "SUNNY OR SHADY?: Students, staff reflect on AI’s impact within education",
  "Despite being hard of hearing, student teacher assures students he is listening",
  "UPHILL JOURNEY: Sophomore with muscular myopathy advocates for herself",
  "Netflix’s live-action adaptation of popular anime and manga series, ‘One Piece’: a treasure to watch",
  "GETTING THE STAR TREATMENT: Colorful celestial-themed pimple patches trending with SH students",
  "REVIEW: Super Nintendo World wins all stars, despite few banana peels",
  "RESPONSE TO UVALDE SHOOTING: Fullerton Joint Union High School District creates new school safety position, SH seeks to hire a fourth campus supervisor",
  "Surge in Omicron COVID-19 variant cases prompt district officials to impose new health and safety protocols, canceling this month’s Open House, sports team dinners and banquets",
];

const research = [
  "How Charles de Gaulle Architected French Foreign Policy",
  "Southeast Asia Politics - Levels of Engagement with Taiwan",
];

type Piece = {
  label: string;
  /** Width and height of the picture in frame px; gap is the space before it. */
  w: number;
  h: number;
  gap: number;
  media:
    | { kind: "img"; src: string; alt: string }
    | { kind: "video"; src: string; poster: string; label: string };
};

/* Four pieces of different sizes laid side by side from x=332. */
const playground: Piece[] = [
  {
    label: "01. JAPAN TRAVELS",
    w: 261,
    h: 391,
    gap: 0,
    media: { kind: "img", src: "/images/v3/japan.jpg", alt: "A garden path beside a traditional building in Japan" },
  },
  {
    label: "02. ASA DATAFEST REDESIGN",
    w: 269,
    h: 99,
    gap: 11,
    media: { kind: "video", src: "/videos/datafest.mp4", poster: "/images/v3/datafest-poster.jpg", label: "ASA DataFest logo redesign" },
  },
  {
    label: "03. FLOWERS FROM PIKE PLACE MARKET",
    w: 287,
    h: 215,
    gap: 18,
    media: { kind: "img", src: "/images/v3/flowers.jpg", alt: "Orange and pink dahlias at Pike Place Market" },
  },
  {
    label: "04. 🍎",
    w: 265,
    h: 268,
    gap: 13,
    media: { kind: "img", src: "/images/v3/apples.jpg", alt: "A drawing of two red apples" },
  },
];

const u = (n: number) => `calc(${n} * var(--u))`;
const num = (i: number) => String(i + 1).padStart(2, "0");

/** "[ ]" whose one inner space shows a marker on hover, without moving text. */
function Bracket({ marker }: { marker: "plus" | "dot" }) {
  return (
    <>
      [
      <span className={styles.slot} aria-hidden>
        {marker === "plus" ? <span className={styles.plus}>+</span> : <span className={styles.dot} />}
      </span>
      ]
    </>
  );
}

/* Zero-width spaces let the trail wrap between any two dots. */
const DOTS = ".\u200b".repeat(260);

/** A numbered line running out to the right edge on a trail of dots. */
function List({ titles }: { titles: string[] }) {
  return (
    <ol className={styles.list}>
      {titles.map((t, i) => (
        <li key={t} className={styles.row}>
          {/* An invisible copy sets the row's height: the title plus " .",
              so the dots that follow the title always show at least one. */}
          <span className={styles.sizer} aria-hidden>
            [ ] {num(i)}. {t} .
          </span>
          <span className={styles.line}>
            <Bracket marker="dot" /> {num(i)}. {t}
            <span className={styles.leader} aria-hidden>
              {" "}
              {DOTS}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/* Figma portfolio-v3: the lists and their headings sit beside the frame on
   the canvas but line up with it — // JOURNALISM at y=905, // RESEARCH at
   1118, // DESIGN PLAYGROUND :) at 1225. (The frame's rows drift 2px off a
   20 pitch; they are evened out here and the gap after them absorbs it.) `space` is the gap above a group
   when another sits before it; `inner` is heading to content. */
const groups = [
  { id: "journalism", tag: "writing", heading: "// JOURNALISM", space: 0, inner: 15 },
  { id: "research", tag: "writing", heading: "// RESEARCH", space: 30, inner: 17 },
  { id: "design", tag: "design", heading: "// DESIGN PLAYGROUND :)", space: 42, inner: 16 },
] as const;

export default function AndSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = groups.filter((g) => filter === "all" || g.tag === filter);

  return (
    <section className={styles.section} id="and" aria-labelledby="and-label">
      <div className={styles.head}>
        <h2 className={styles.label} id="and-label">
          /02 AND?
        </h2>
        <span className={styles.rule} aria-hidden />
        <div className={styles.filters} role="group" aria-label="Filter">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`${styles.filter} ${filter === f.id ? styles.on : ""}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              <Bracket marker="plus" /> {f.label}
            </button>
          ))}
        </div>
      </div>

      {shown.map((g, i) => (
        <div
          key={g.id}
          className={styles.group}
          // The first group shown sits 28 under the head row (877 -> 905).
          style={{ marginTop: u(i === 0 ? 28 : g.space) }}
        >
          <h3 className={styles.groupHead}>{g.heading}</h3>
          <div style={{ marginTop: u(g.inner) }}>
            {g.id === "journalism" && <List titles={journalism} />}
            {g.id === "research" && <List titles={research} />}
            {g.id === "design" && (
              <div className={styles.items}>
                {playground.map((item) => (
                  <figure
                    key={item.label}
                    className={styles.item}
                    style={{ width: u(item.w), marginLeft: u(item.gap) }}
                  >
                    <figcaption className={styles.caption}>
                      <Bracket marker="dot" /> {item.label}
                    </figcaption>
                    <div
                      className={`${styles.media} ${item.media.kind === "video" ? styles.framed : ""}`}
                      style={{ height: u(item.h) }}
                    >
                      {item.media.kind === "img" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.media.src} alt={item.media.alt} />
                      ) : (
                        <video
                          src={item.media.src}
                          poster={item.media.poster}
                          aria-label={item.media.label}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          disablePictureInPicture
                          disableRemotePlayback
                        />
                      )}
                    </div>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
