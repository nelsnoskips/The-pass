import { ENTRANCE, NAV, PILLARS } from "@/lib/site";
import { CHAPTERS, STORY } from "@/lib/company";
import { ENTRY_SLIDES, IMAGES, asset } from "@/lib/images";
import { REFINED_HERO_SUB } from "@/lib/refined";
import { HeroFilm } from "@/components/hero-film";

/**
 * Round 4, second pass (Nelson and Alex, 1 Dec): less to read, more to
 * see. The homepage directs and impresses, the way a product page does;
 * the detail lives on the inner pages.
 *
 * Three sections, then the FAQ (kept on every version for AI search):
 *   1. the hero: our landing photograph, one line, two doors;
 *   2. the history, stacked and short: a year, a title, a picture;
 *   3. "Intelligence, applied": Alex's four squares, one per line of
 *      work, each a photograph that opens its page.
 *
 * Everything sits in one narrow column. The three review styles share
 * this markup; v6.css reads html[data-style] and dresses it.
 */

/* ------------------------------------------------------------ hero --- */

export function Hero() {
  const plate = ENTRY_SLIDES[0];
  return (
    <section className="hx" aria-labelledby="hx-h">
      <div className="hx-copy v6-wrap">
        <h1 id="hx-h" className="hx-h1">
          {process.env.NEXT_PUBLIC_ORRAVAN_R3 === "on" ? (
            /* Alex, round 3 (7 Dec): capitals, and the year comes out. */
            <>
              <span>Delivering Senior Level</span> <span>Service.</span>
            </>
          ) : (
            <>
              <span>{ENTRANCE.headA}</span> <span>{ENTRANCE.headB}</span>
            </>
          )}
        </h1>
        <p className="hx-sub">
          {process.env.NEXT_PUBLIC_ORRAVAN_EDITION === "refined" ? REFINED_HERO_SUB : "Commercial mechanical and HVAC, backed by intelligence."}
        </p>
        <div className="hx-actions">
          {process.env.NEXT_PUBLIC_ORRAVAN_R4 === "on" ? (
            /* Alex, 12 Dec: the orange button opens the Service Portal. */
            <a href={NAV.portalHref} className="v6-btn" target="_blank" rel="noopener noreferrer">
              {NAV.portal}
            </a>
          ) : (
            <a href={asset("/request-quote")} className="v6-btn">
              {ENTRANCE.primary}
            </a>
          )}
          <a href={asset("/request-quote")} className="v6-btn-line hx-line">
            {ENTRANCE.secondary}
          </a>
        </div>
      </div>
      {process.env.NEXT_PUBLIC_ORRAVAN_BLUE === "on" ? (
        /* Version 2 (Nelson, 8 Dec): the picture grows to fill the screen
           as you scroll, then hands over to the blue. */
        <HeroFilm src={asset(plate.src)} alt={plate.alt} focus={plate.focus} line="Fifty people. One standard." />
      ) : (
        <div className="hx-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(plate.src)} alt={plate.alt} style={{ objectPosition: plate.focus }} fetchPriority="high" />
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------- timeline --- */

/** "Small Business Enterprise" → "SBE". */
function initials(words: string) {
  return words
    .split(" ")
    .map((w) => w[0])
    .join("");
}

/** The history, stacked and short: a year, a title, a picture. The
    one-line stories stay on the Team page. */
export function Timeline() {
  return (
    <section id="story" className="tx" aria-labelledby="tx-h">
      <div className="v6-wrap tx-in">
        <header className="tx-head">
          <h2 id="tx-h" className="tx-h2">
            {STORY.head.join(" ")}
          </h2>
          <p className="tx-sub">One truck became a union shop of fifty.</p>
        </header>

        <ol className="tx-list">
          {CHAPTERS.map((c) => {
            const photo = c.slot ? IMAGES[c.slot] : undefined;
            return (
              <li key={c.id} className={`tx-item${photo ? "" : " tx-item-badges"}`}>
                {photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="tx-photo"
                    src={asset(photo.src)}
                    alt={photo.alt}
                    loading="lazy"
                    style={{ objectPosition: c.focus }}
                  />
                )}
                <span className="tx-year">{c.year}</span>
                <h3 className="tx-title">{c.title}</h3>
                {c.words && (
                  <ul className="tx-badges" aria-label="Certifications">
                    {c.words.map((w) => (
                      <li key={w} className="tx-badge">
                        <span className="tx-badge-mark">{initials(w)}</span>
                        <span className="tx-badge-name">{w}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>

        <a href={asset("/team")} className="v6-link tx-more">
          {STORY.cta}
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------- intelligence, applied --- */

/** Alex's four squares: Retrofit, Automation, Service, Maintenance.
    One picture (or, on the icons preview, one drawn icon) and one short
    line each; the page behind it has the rest. */
const WORK: Record<string, { slot: string; line: string; icon: React.ReactNode }> = {
  Retrofit: {
    slot: "service-hvac",
    line: "More from the building you have.",
    // a fan in its housing
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        {[0, 120, 240].map((r) => (
          <path key={r} transform={`rotate(${r} 12 12)`} d="M12 12c-.2-2.6.9-4.9 2.9-5.3 1.4-.3 2.2.9 1.4 2.2-.9 1.5-2.4 2.4-4.3 3.1" />
        ))}
        <circle cx="12" cy="12" r="1" />
      </>
    ),
  },
  Automation: {
    slot: "service-automation",
    line: "Controls that know what is running.",
    // a controller chip
    icon: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
        <path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3" />
      </>
    ),
  },
  Service: {
    slot: "decision-field",
    line: "People who know your building.",
    // a wrench
    icon: <path d="M15.5 3.5a5 5 0 0 0-4.8 6.6L3.9 16.9a2 2 0 0 0 2.8 2.8l6.8-6.8a5 5 0 0 0 6.6-4.8l-2.9 2.9-2.6-.7-.7-2.6z" />,
  },
  Maintenance: {
    slot: "service-monitoring",
    line: "Small problems, caught early.",
    // a calendar with a tick
    icon: (
      <>
        <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
        <path d="M8 3v4M16 3v4M3.5 10h17M9 15.2l2 2 4-4" />
      </>
    ),
  },
};

const ICONS = process.env.NEXT_PUBLIC_ORRAVAN_TILES === "icons";

function Arrow() {
  return (
    <span className="wx-arrow" aria-hidden>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}

export function Work() {
  return (
    <section id="services" className="wx" aria-labelledby="wx-h">
      <div className="v6-wrap">
        <header className="wx-head">
          <h2 id="wx-h" className="tx-h2">
            Intelligence, applied.
          </h2>
          <a href={asset("/services")} className="v6-link wx-more">
            Explore services
          </a>
        </header>
        <ul className={`wx-grid${ICONS ? " wx-icons" : ""}`}>
          {PILLARS.map((p) => {
            const w = WORK[p.name];
            const photo = IMAGES[w.slot];
            return (
              <li key={p.name}>
                <a href={asset(p.href)} className="wx-tile">
                  {ICONS ? (
                    <span className="wx-icon" aria-hidden>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        {w.icon}
                      </svg>
                    </span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(photo.src)} alt="" loading="lazy" />
                  )}
                  <Arrow />
                  <span className="wx-text">
                    <span className="wx-name">{p.name}</span>
                    <span className="wx-line">{w.line}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ FAQ --- */

/** The FAQ keeps its own markup and FAQPage data (components/faq.tsx);
    on the homepage it sits in this wrapper so it reads as part of the
    same page: one centred column, the same headline type. */
export function FaqFrame({ children }: { children: React.ReactNode }) {
  return <div className="fx">{children}</div>;
}
