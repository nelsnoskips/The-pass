import { ENTRANCE, PILLARS } from "@/lib/site";
import { CHAPTERS, STORY } from "@/lib/company";
import { ENTRY_SLIDES, IMAGES, asset } from "@/lib/images";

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
          <span>{ENTRANCE.headA}</span> <span>{ENTRANCE.headB}</span>
        </h1>
        <p className="hx-sub">Commercial mechanical and HVAC, backed by intelligence.</p>
        <div className="hx-actions">
          <a href={asset("/request-quote")} className="v6-btn">
            {ENTRANCE.primary}
          </a>
          <a href={asset("/request-quote")} className="v6-btn-line hx-line">
            {ENTRANCE.secondary}
          </a>
        </div>
      </div>
      <div className="hx-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(plate.src)} alt={plate.alt} style={{ objectPosition: plate.focus }} fetchPriority="high" />
      </div>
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
    One photograph and one short line each; the page behind it has the
    rest. */
const WORK: Record<string, { slot: string; line: string }> = {
  Retrofit: { slot: "service-hvac", line: "More from the building you have." },
  Automation: { slot: "service-automation", line: "Controls that know what is running." },
  Service: { slot: "decision-field", line: "People who know your building." },
  Maintenance: { slot: "service-monitoring", line: "Small problems, caught early." },
};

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
        <ul className="wx-grid">
          {PILLARS.map((p) => {
            const w = WORK[p.name];
            const photo = IMAGES[w.slot];
            return (
              <li key={p.name}>
                <a href={asset(p.href)} className="wx-tile">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(photo.src)} alt="" loading="lazy" />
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
