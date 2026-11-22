import Link from "next/link";
import AutoVideo from "@/components/AutoVideo";
import Dateline, { Clover } from "@/components/Dateline";
import GradientThumb from "@/components/GradientThumb";
import styles from "./home.module.css";

type Project = {
  meta: string;
  title: string;
  desc: string;
  src?: string;
  /** When set, the thumbnail plays this on loop instead of showing `src`,
   *  which becomes its poster. */
  video?: string;
  /** When set, the thumbnail is drawn rather than loaded — a live gradient. */
  gradient?: boolean;
  /**
   * Artwork whose own edges are a flat colour is fitted whole into the box and
   * the surround painted that same colour, so the box can be any height
   * without cropping into the picture. Photographs that bleed to their edges
   * have no such colour and stay cover-fit.
   */
  bg?: string;
  /**
   * Where the contained artwork sits in its box. Artwork that deliberately
   * bleeds off one of its own edges is anchored to that edge, so the bleed
   * stays flush with the card instead of floating with a band beyond it.
   */
  anchor?: React.CSSProperties["objectPosition"];
  /**
   * Thumbnail box, taken position-for-position from the matching card on
   * emmiwu.com — not the native size of the artwork. The image is cover-fit
   * into it, so each Figma frame should be redesigned to this ratio.
   */
  w: number;
  h: number;
  href?: string;
  external?: boolean;
  /** Turns the cursor into a labelled pill over this card, as on the About page. */
  cursorTag?: string;
};

/* Box heights belong to positions rather than to projects: the sequence
   583 / 502 / 641 / 858 / 641 runs down the page, so inserting a project slides
   every later card into the next slot's size and the stagger is preserved.

   One list in reading order, dealt alternately into the two columns: item 1
   heads the left column, item 2 the right, item 3 sits under item 1, and so
   on. Inserting a project therefore slides every later card one place along
   rather than pushing a whole column down. */
const projects: Project[] = [
  {
    meta: "INTUIT - FALL 2026",
    title: "CreditKarma for Gen Z",
    desc: "Financial habits for younger generations",
    gradient: true,
    w: 729,
    h: 583,
    cursorTag: "CURRENTLY LEADING",
  },
  {
    meta: "WISE SCALE - SUMMER 2026",
    title: "Live Map for Data Collection",
    desc: "Visualizing and understanding data on water insecurity across the globe",
    src: "/images/work/live-map.jpg",
    w: 729,
    h: 502,
    href: "/work/wise-scale",
  },
  {
    meta: "KNIGHT LAB - SPRING 2026",
    title: "Digital Twins in Journalism",
    desc: "Deeply trained AI personalities helping identify blinds spots before publication",
    src: "/images/work/digital-twins.png",
    video: "/videos/digital-twins.mp4",
    bg: "#97ad87",
    w: 729,
    h: 641,
    href: "/work/synthetic-audience-auditing",
  },
  {
    meta: "APP DEVELOPMENT - SPRING 2026",
    title: "Collaborative Bucket List Concept",
    desc: "Building a simple web app to make sure we never miss out of things we want to do with loved ones",
    src: "/images/work/bucket-list.jpg",
    bg: "#0c9e8b",
    // The phones run off the bottom of this export, so pin it there and let
    // the slack become headroom above them.
    anchor: "bottom",
    w: 729,
    h: 858,
    href: "/work/listly",
  },
  {
    meta: "STORYTELLING FOR THE WEB - SPRING 2026",
    title: "A Chicago Food Business Story",
    desc: "Writing, photographing and designing a Chicago story for the web",
    src: "/images/work/chicago-food.png",
    video: "/videos/chicago-food.mp4",
    bg: "#fbf3e6",
    w: 729,
    h: 641,
    href: "https://jaimiechun.github.io/morning-jay-s-story/",
    external: true,
  },
  {
    meta: "VARIOUS PUBLICATIONS - ONGOING",
    title: "Editorial Design",
    desc: "Creating editorial illustrations to translate narratives into visual storytelling.",
    src: "/images/work/editorial-design.jpg",
    bg: "#7a81eb",
    w: 729,
    h: 583,
    href: "/work/editorial-design",
  },
];

const left = projects.filter((_, i) => i % 2 === 0);
const right = projects.filter((_, i) => i % 2 === 1);

/** Contain-and-blend when the artwork has a flat edge colour, cover otherwise. */
function fit(project: Project): React.CSSProperties {
  if (!project.bg) return {};
  return {
    objectFit: "contain",
    objectPosition: project.anchor ?? "center",
    background: project.bg,
  };
}

function Card({ project, order }: { project: Project; order: number }) {
  const body = (
    <>
      {project.gradient ? (
        <GradientThumb
          className={styles.thumb}
          style={{ aspectRatio: `${project.w} / ${project.h}` }}
        />
      ) : project.video ? (
        <AutoVideo
          className={styles.thumb}
          src={project.video}
          poster={project.src}
          label={project.title}
          style={{ aspectRatio: `${project.w} / ${project.h}`, ...fit(project) }}
        />
      ) : (
        <img
          className={styles.thumb}
          src={project.src}
          alt={project.title}
          width={project.w}
          height={project.h}
          style={{ aspectRatio: `${project.w} / ${project.h}`, ...fit(project) }}
        />
      )}
      <p className={styles.meta}>{project.meta}</p>
      <h2 className={styles.title}>{project.title}</h2>
      <p className={styles.desc}>{project.desc}</p>
    </>
  );

  // A card with no destination is plain content — not focusable, not clickable
  // — but still carries its cursor tag so hovering explains why.
  if (!project.href) {
    return (
      <div
        className={styles.card}
        style={{ order }}
        data-cursor={project.cursorTag ? "tag" : undefined}
        data-cursor-label={project.cursorTag}
      >
        {body}
      </div>
    );
  }

  return (
    <Link
      href={project.href}
      target={project.external ? "_blank" : undefined}
      rel={project.external ? "noopener noreferrer" : undefined}
      className={styles.card}
      style={{ order }}
      data-cursor={project.cursorTag ? "tag" : undefined}
      data-cursor-label={project.cursorTag}
    >
      {body}
    </Link>
  );
}

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <div className={styles.introText}>
          <Dateline className={styles.dateline} clover={false} />
          <p className={styles.greeting}>Hi! I&rsquo;m</p>
          <h1 className={styles.name}>Jaimie Chun</h1>
          <p className={styles.tagline}>
            an <strong>engineer</strong> who builds with the curiosity and rigor
            of a journalist
          </p>
          <p className={styles.tag}>
            <span className={styles.bracket}>[</span>CS + Journalism @ Northwestern
            <span className={styles.bracket}>]</span>
          </p>
        </div>
        <Clover className={styles.introArt} />
      </header>

      <div className={styles.grid}>
        <div className={styles.col}>
          {left.map((p) => (
            <Card key={p.title} project={p} order={projects.indexOf(p)} />
          ))}
        </div>
        <div className={styles.col}>
          {right.map((p) => (
            <Card key={p.title} project={p} order={projects.indexOf(p)} />
          ))}
        </div>
      </div>
    </div>
  );
}
