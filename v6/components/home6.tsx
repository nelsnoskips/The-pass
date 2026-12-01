import { ENTRANCE, PILLARS, SERVICES } from "@/lib/site";
import { CHAPTERS, STORY } from "@/lib/company";
import { IMAGES, asset } from "@/lib/images";

/**
 * Round 4 (Alex, 1 Dec): the homepage, simpler and narrower.
 *
 * Four sections and the FAQ. Every block sits in one 64rem column, body
 * copy stays under 65 characters, and the opening three sections (hero,
 * timeline, pillars) share a single navy so the blues match. The three
 * review styles (light, blue, signature) are the same markup; v6.css
 * reads `html[data-style]` and dresses it.
 */

/* ------------------------------------------------------------ hero --- */

export function Hero() {
  const team = IMAGES["story-2024"];
  return (
    <section className="v6-sec v6-hero" aria-labelledby="v6-hero-h">
      <div className="v6-wrap v6-hero-in">
        <div className="v6-hero-copy">
          <p className="v6-meta">Commercial mechanical and HVAC</p>
          <h1 id="v6-hero-h" className="v6-h1">
            {ENTRANCE.headA} {ENTRANCE.headB}
          </h1>
          <p className="v6-lede">{ENTRANCE.body}</p>
          <div className="v6-actions">
            <a href={asset("/request-quote")} className="v6-btn">
              {ENTRANCE.primary}
            </a>
            <a href={asset("/request-quote")} className="v6-btn-line">
              {ENTRANCE.secondary}
            </a>
          </div>
          <p className="v6-phone">
            Or call <a href={ENTRANCE.phoneHref}>{ENTRANCE.phone}</a>
          </p>
        </div>
        <figure className="v6-hero-fig">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(team.src)} alt={team.alt} />
        </figure>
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

/** The history, stacked: one row per year in a narrow column, a small
    photograph where there is one, the 2018 certifications as badges. */
export function Timeline() {
  return (
    <section id="story" className="v6-sec v6-tl" aria-labelledby="v6-tl-h">
      <div className="v6-wrap v6-tl-in">
        <header className="v6-tl-head">
          <h2 id="v6-tl-h" className="v6-h2">
            {STORY.head.join(" ")}
          </h2>
          <p className="v6-body">{STORY.copy}</p>
        </header>

        <ol className="v6-tl-list">
          {CHAPTERS.map((c) => {
            const photo = c.slot ? IMAGES[c.slot] : undefined;
            return (
              <li key={c.id} className="v6-tl-row">
                <span className="v6-tl-year">{c.year}</span>
                <div className="v6-tl-text">
                  <h3 className="v6-tl-title">{c.title}</h3>
                  <p className="v6-tl-line">{c.line}</p>
                  {c.words && (
                    <ul className="v6-badges" aria-label="Certifications">
                      {c.words.map((w) => (
                        <li key={w} className="v6-badge">
                          <span className="v6-badge-mark">{initials(w)}</span>
                          <span className="v6-badge-name">{w}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="v6-tl-photo"
                    src={asset(photo.src)}
                    alt={photo.alt}
                    loading="lazy"
                    style={{ objectPosition: c.focus }}
                  />
                )}
              </li>
            );
          })}
        </ol>

        <a href={asset("/team")} className="v6-link">
          {STORY.cta}
        </a>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- pillars --- */

export function Pillars6() {
  return (
    <section id="pillars" className="v6-sec v6-pillars" aria-labelledby="v6-pillars-h">
      <div className="v6-wrap">
        <h2 id="v6-pillars-h" className="sr-only">
          What we do
        </h2>
        <ol className="v6-pillar-list">
          {PILLARS.map((p, i) => (
            <li key={p.name}>
              {/* Round 4 follow-up: Alex's four squares, one per line of
                  work, each opening its own page. */}
              <a href={asset(p.href)} className="v6-pillar">
                <span className="v6-pillar-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="v6-pillar-name">{p.name}</h3>
                <p className="v6-pillar-detail">{p.detail}</p>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------- intelligence, applied --- */

export function Services6() {
  return (
    <section id="services" className="v6-sec v6-services" aria-labelledby="v6-services-h">
      <div className="v6-wrap">
        <div className="v6-sec-head">
          <h2 id="v6-services-h" className="v6-h2">
            {SERVICES.head.join(" ")}
          </h2>
          <a href={asset("/services")} className="v6-btn-line">
            {SERVICES.cta}
          </a>
        </div>
        <ul className="v6-service-grid">
          {SERVICES.items.map((item) => {
            const photo = IMAGES[item.slot];
            return (
              <li key={item.name} id={item.slot} className="v6-service">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(photo.src)} alt={photo.alt} loading="lazy" />
                <h3 className="v6-service-name">
                  <a href={asset(item.href)}>{item.name}</a>
                </h3>
                <p className="v6-service-detail">{item.detail}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
