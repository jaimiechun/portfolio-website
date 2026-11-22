import type { Metadata } from "next";
import Link from "next/link";
import styles from "../case-study.module.css";

export const metadata: Metadata = {
  title: "WISE Scale Live Map — Jaimie Chun",
};

const LIVE_MAP = "https://jaimiechun.github.io/lib-map-v2/";

// Figma frame 220:2. The hero is a 1242x630 gradient with the screen recording
// floated in its centre at 870 wide.
const HERO_H = 630;
const GRADIENT = "url(/images/wise/cosmos.jpg)";
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

const needs = [
  {
    user: "Stakeholders & funders",
    job: "“Show me the global footprint of this work.”",
    product: "Give headline coverage figures at a glance; make the map embeddable on other site",
  },
  {
    user: "Researchers & analysts",
    job: "“Is there data for my country or region, and how do I get it?”",
    product:
      "Search by country, city, contact or source; show each study’s status, instrument and link to the publication or DOI",
  },
  {
    user: "Field teams & partners",
    job: "“Our study isn’t listed.”",
    product: "Let them submit their own entry, without anything going live unreviewed",
  },
  {
    user: "Research team (internal)",
    job: "“Keep the map accurate without becoming engineers.”",
    product:
      "Keep the spreadsheet as the source of truth; make updates a repeatable, validated routine",
  },
];

// Product walkthrough. Each screenshot sits centred on a 1048-wide gradient
// panel; w is its width in the frame.
const walkthrough = [
  {
    label: "01 / OVERVIEW",
    heading: "Coverage at a glance",
    src: "/images/wise/overview.png",
    alt: "The WISE data map: a world map of study locations with annotated headline figures, submission button and filters",
    w: 865,
  },
  {
    label: "02 / NAVIGATION",
    heading: "Search and filters that match how researchers narrow down",
    src: "/images/wise/navigation.png",
    alt: "Annotated search box and filter panel on the WISE data map",
    w: 879,
  },
  {
    label: "03 / COUNTRY DETAIL",
    heading: "Every study is one click from its source",
    src: "/images/wise/country-detail.png",
    alt: "A country’s detail panel listing each study with its status, instrument and source link",
    w: 765,
  },
  {
    label: "04 / DATA SUBMISSION",
    heading: "Turning inbound emails into structured submissions",
    src: "/images/wise/submission.png",
    alt: "The submission form partners use to add a missing study for review",
    w: 773,
  },
];

export default function WiseScale() {
  return (
    <div
      className={styles.page}
      style={
        {
          "--case-accent": "#3f85d7",
          "--hero-h": String(HERO_H),
          "--panel-bg": GRADIENT,
        } as React.CSSProperties
      }
    >
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.arrow} src="/images/work/arrow-left.svg" alt="" aria-hidden />
          HOME
        </Link>
        <a href="#overview" className={styles.sectionLink}>
          OVERVIEW
        </a>
        <a href="#brief" className={styles.sectionLink}>
          THE BRIEF
        </a>
        <a href="#opportunity" className={styles.sectionLink}>
          OPPORTUNITY
        </a>
        <a href="#walkthrough" className={styles.sectionLink}>
          PRODUCT WALKTHROUGH
        </a>
        <a
          href={LIVE_MAP}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.sectionLink}
        >
          ACCESS DASHBOARD HERE!
        </a>
      </aside>

      <div className={styles.divider} aria-hidden />

      <div className={`${styles.hero} ${styles.gradient}`}>
        <video
          className={styles.floated}
          src="/videos/wise-map.mp4"
          poster="/images/wise/hero-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-label="Screen recording of the WISE data map in use"
          style={{ width: pct(870, 1242), pointerEvents: "none" }}
        />
      </div>

      <div className={styles.body}>
        <h1 className={styles.title} id="overview">
          Turning a researcher&rsquo;s inbox into a self-serve data platform
        </h1>

        <div className={styles.metaRow}>
          <div className={styles.metaCol}>
            <p className={styles.label}>TIMELINE</p>
            <p className={styles.metaValue}>June &ndash; August 2026</p>
          </div>
          <div className={styles.metaCol}>
            <p className={styles.label}>ROLE</p>
            <p className={styles.metaValue}>
              Product Manager
              <br />
              Sole Builder
            </p>
          </div>
          <div className={styles.metaCol}>
            <p className={styles.label}>STAKEHOLDERS</p>
            <p className={styles.metaValue}>
              WISE Scales lead researcher
              <br />
              WISE Scales research team
              <br />
              External researchers/funders
              <br />
              Partner Organizations
            </p>
          </div>
          <div className={styles.metaCol}>
            <p className={styles.label}>TOOLS / SKILLS</p>
            <p className={styles.metaValue}>
              Claude Code
              <br />
              JavaScript + Leaflet
              <br />
              Python data pipeline
              <br />
              Google Apps Script
            </p>
          </div>
        </div>

        <section className={styles.section} id="brief">
          <p className={styles.label}>THE BRIEF</p>
          <h2 className={styles.sectionHeading}>
            How might researchers find WISE data without emailing one person?
          </h2>
          <div className={styles.prose}>
            <p>
              The Water Insecurity Experiences (WISE) Scales are used by research
              teams around the world, and the lead researcher and mentor (Dr. Sera
              Young) had become the one place anyone could find out where data
              existed. Every question meant an email and every answer meant
              digging through a tracker spreadsheet by hand.
            </p>
            <p>That created a bottleneck that slowed everyone down.</p>
            <p>
              How might we let researchers and stakeholders find WISE data on
              their own, without routing every question through one person?
            </p>
            <p>
              The constraints set the shape of the product: one builder, no
              budget for servers or a database, and a research team whose source
              of truth was (and would stay) a spreadsheet.
            </p>
          </div>
          <a
            className={styles.band}
            href={LIVE_MAP}
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/wise/dashboard-banner.png"
              alt="The live map’s header: Water Insecurity Experiences Scales Data Availability, with data in 100 countries and an “Is your site missing?” button"
              width={1135}
              height={46}
            />
          </a>
        </section>

        <section className={styles.section} id="users">
          <p className={styles.label}>USERS &amp; WHAT THEY NEEDED</p>
          <h2 className={styles.sectionHeading}>
            Four groups needed the same data for very different reasons.
          </h2>
          <div className={styles.prose}>
            <p>
              I worked with the research team to sort inbound requests into three
              jobs to be done.
            </p>
          </div>
          <div className={styles.matrixWrap}>
            <table className={styles.matrix}>
              <thead>
                <tr>
                  <th scope="col">USER</th>
                  <th scope="col">JOB TO BE DONE</th>
                  <th scope="col">WHAT THE PRODUCT HAD TO DO</th>
                </tr>
              </thead>
              <tbody>
                {needs.map((n, i) => (
                  <tr key={n.user}>
                    <td>
                      {i + 1}. {n.user}
                    </td>
                    <td>{n.job}</td>
                    <td>{n.product}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} id="opportunity">
          <p className={styles.label}>THE OPPORTUNITY</p>
          <h2 className={styles.sectionHeading}>
            WISE didn&rsquo;t need more data. It needed a way to reach the data
            it already had.
          </h2>
          <div className={styles.prose}>
            <p>
              The information already existed &mdash; it just wasn&rsquo;t
              reachable. The opportunity wasn&rsquo;t to collect new data. It was
              to publish the tracker as a product: a public, searchable reference
              and turn the inbox into a structured intake queue.
            </p>
          </div>
        </section>

        {walkthrough.map((s, i) => (
          <section
            key={s.label}
            className={styles.section}
            id={i === 0 ? "walkthrough" : undefined}
          >
            <p className={styles.label}>{s.label}</p>
            <h2 className={styles.sectionHeading}>{s.heading}</h2>
            <div className={`${styles.panel} ${styles.gradient}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.floated}
                src={s.src}
                alt={s.alt}
                style={{ width: pct(s.w, 1048) }}
              />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
