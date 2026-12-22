import Link from "next/link";
import AndSection from "@/components/AndSection";
import Footer from "@/components/Footer";
import styles from "./home.module.css";

/* Home / work, v3 — Figma portfolio-v3 frame 1:2 (1512 wide). Every length in
   home.module.css is the frame's pixel value times --u, so the page keeps the
   frame's proportions at any width. */

/** A picture laid on a card's thumbnail, in the card's own 349x294 frame. */
type Piece = {
  src: string;
  /** When set, the piece is a looping clip and src is its poster. */
  video?: string;
  alt: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Corner radii in frame px, clockwise from top-left. */
  radius?: [number, number, number, number];
};

type Project = {
  title: string;
  meta: string;
  /** The card's backdrop: a gradient or flat fill from the frame. */
  fill: string;
  pieces?: Piece[];
  href?: string;
  external?: boolean;
  /** Shows COMING SOON in place of the VIEW link. */
  comingSoon?: boolean;
};

const W = 349;
const H = 294;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

const projects: Project[] = [
  {
    title: "News Performance Dashboard",
    meta: "DATA VIS / DATA SCIENCE",
    fill: "linear-gradient(to bottom, #fe9144, #ffb37e 50%, #ffd4b8)",
    pieces: [
      { src: "/images/v3/news.png", alt: "News story performance dashboard: visit rate by number of images", x: 22, y: 56, w: 307, h: 179, radius: [5, 5, 5, 5] },
    ],
    href: "https://jaimiechun.shinyapps.io/news-performance-dashboard/",
    external: true,
  },
  {
    title: "Intuit Credit Karma",
    meta: "PRODUCT MANAGEMENT",
    fill: "linear-gradient(to bottom, #7dcd81, #99a169 30.288%, #568d59 50.481%, #4e8051 75%, #3f6741)",
    pieces: [
      { src: "/images/v3/intuit-a.png", alt: "Credit Karma for Gen Z: “Your week, by the numbers” screen", x: 29, y: 0, w: 146, h: 278 },
      { src: "/images/v3/intuit-b.png", alt: "Credit Karma for Gen Z: “Billionaire speedrun” screen", x: 169, y: 30, w: 174, h: 264 },
    ],
    comingSoon: true,
  },
  {
    title: "WISE Scale Data Collection Map",
    meta: "PRODUCT DEVELOPMENT",
    fill: "linear-gradient(to bottom, #5074e0, #4f7ec5 50%, #0e2568)",
    pieces: [
      { src: "/images/v3/wise.png", alt: "The WISE data map showing study locations worldwide", x: 39, y: 49, w: 310, h: 190, radius: [5, 0, 0, 5] },
    ],
    href: "/work/wise-scale",
  },
  {
    title: "A Chicago Food Business Story",
    meta: "STORYTELLING FOR THE WEB",
    fill: "linear-gradient(to bottom, #97dbe4, #515f7c)",
    pieces: [
      { src: "/images/v3/chicago.png", alt: "The opening of the Morning Jay’s web story", x: 0, y: 46, w: 92, h: 199 },
      { src: "/images/v3/chicago-2.png", alt: "A page of the Morning Jay’s web story", x: 76, y: 46, w: 204, h: 199 },
    ],
    href: "https://jaimiechun.github.io/morning-jay-s-story/",
    external: true,
  },
  {
    title: "Digital Twins in Journalism",
    meta: "PRODUCT DEVELOPMENT",
    fill: "linear-gradient(to bottom, #ffe2e2, #cd7e7e 50%, #998787)",
    pieces: [
      { src: "/images/v3/twins-poster.jpg", video: "/videos/twins-v3.mp4", alt: "Digital Twins research prototype in use", x: 24, y: 31, w: 297, h: 230, radius: [12, 12, 12, 12] },
    ],
    href: "/work/synthetic-audience-auditing",
  },
  {
    title: "Editorial Strategy",
    meta: "JOURNALISM",
    fill: "linear-gradient(to bottom, rgba(223, 164, 28, 0.16), rgba(189, 150, 8, 0.57) 41.35%, #996e00)",
    pieces: [
      { src: "/images/v3/editorial.png", alt: "A “Dear readers” editor’s letter", x: 69, y: 23, w: 211, h: 277, radius: [7, 7, 7, 7] },
    ],
  },
];

/* arrow-up-right.svg from the frame, drawn inline so its strokes follow the
   text colour and darken with VIEW on hover. */
function ArrowUpRight() {
  return (
    <svg className={styles.arrow} width="19" height="19" viewBox="0 0 19 19" fill="none" aria-hidden>
      <rect width="19" height="19" fill="white" fillOpacity="0.51" />
      <path d="M5.54167 13.4583L13.4583 5.54167" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.54167 5.54167H13.4583V13.4583" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Card({ p }: { p: Project }) {
  const body = (
    <>
      <div className={styles.thumb} style={{ background: p.fill }}>
        {p.pieces?.map((piece) => {
          const place: React.CSSProperties = {
            left: pct(piece.x, W),
            top: pct(piece.y, H),
            width: pct(piece.w, W),
            height: pct(piece.h, H),
            borderRadius: piece.radius?.map((r) => `calc(${r} * var(--u))`).join(" "),
          };
          return piece.video ? (
            <video
              key={piece.src}
              className={styles.piece}
              style={place}
              src={piece.video}
              poster={piece.src}
              aria-label={piece.alt}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={piece.src} src={piece.src} alt={piece.alt} className={styles.piece} style={place} />
          );
        })}
      </div>
      <h2 className={styles.title}>{p.title}</h2>
      <div className={styles.metaRow}>
        <span>{p.meta}</span>
        {p.comingSoon ? (
          <span>COMING SOON</span>
        ) : p.external ? (
          <span className={styles.view}>
            VIEW
            <ArrowUpRight />
          </span>
        ) : (
          <span className={styles.view}>
            VIEW [<span className={styles.plus}>+</span>]
          </span>
        )}
      </div>
    </>
  );

  if (!p.href) {
    return (
      <div className={styles.card}>
        {body}
      </div>
    );
  }

  return (
    <Link
      href={p.href}
      className={styles.card}
      target={p.external ? "_blank" : undefined}
      rel={p.external ? "noopener noreferrer" : undefined}
    >
      {body}
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <div className={styles.page}>
        {/* The frame's divider between sidebar and work: a white 1px line at
            x=306 from the header rule down to the footer. */}
        <div className={styles.divider} aria-hidden />

        {/* Spans the page's full height so its sticky child stays put while
            the work scrolls, then leaves with it as the footer arrives. */}
        <aside className={styles.sideTrack}>
          <div className={styles.side}>
            <p>
              Jaimie Chun is an engineer who builds with the curiosity and rigor
              of a journalist.
            </p>
            <p>Currently studying CS &amp; Journalism at Northwestern.</p>
          </div>
        </aside>

        <div className={styles.main}>
          <section aria-labelledby="selected-work">
            <h1 className={styles.label} id="selected-work">
              /01 SELECTED WORK
            </h1>
            <div className={styles.grid}>
              {projects.map((p) => (
                <Card key={p.title} p={p} />
              ))}
            </div>
          </section>

          <AndSection />
        </div>
      </div>
      <Footer />
    </>
  );
}
