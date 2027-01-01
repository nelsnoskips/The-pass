import { EXPERTISE, MILESTONES, REFINED_STORY, SERVED } from "@/lib/refined";
import { IMAGES, asset } from "@/lib/images";

/**
 * The refined Version A sections (Danny's feedback, 2 Dec): the history
 * as six milestone cards, the four services as "Where mechanical meets
 * intelligence", and "Industries we serve" above the FAQ. They reuse the
 * homepage's type and colours; only the layout of each section is new.
 */

const TEXT_STORY = process.env.NEXT_PUBLIC_ORRAVAN_STORY === "text";
const ALT_CARDS = process.env.NEXT_PUBLIC_ORRAVAN_CARDS === "alt";
const R3 = process.env.NEXT_PUBLIC_ORRAVAN_R3 === "on";
/** Version 2 from the 7 Dec call: the history flows with the page on the
    blue field instead of scrolling inside its own box. */
const BLUE = process.env.NEXT_PUBLIC_ORRAVAN_BLUE === "on";
const R4 = process.env.NEXT_PUBLIC_ORRAVAN_R4 === "on";
const INNER_SCROLL = R3 && !BLUE;

function initials(words: string) {
  return words
    .split(" ")
    .map((w) => w[0])
    .join("");
}

/* -------------------------------------------------------- history --- */

export function Story() {
  return (
    <section id="story" className="tx rs" aria-labelledby="rs-h">
      <div className="v6-wrap rs-in">
        <header className="tx-head">
          <p className="rx-eyebrow">{REFINED_STORY.eyebrow}</p>
          <h2 id="rs-h" className="tx-h2 rx-h2">
            {REFINED_STORY.head.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
          <p className="rx-copy rs-copy">{REFINED_STORY.copy}</p>
        </header>

        {/* Round 3 (Alex): the milestones scroll inside the blue band, so
            the whole history reads without leaving it. */}
        <div className={INNER_SCROLL ? "rs-scroll" : "rs-flow"} tabIndex={INNER_SCROLL ? 0 : undefined} role={INNER_SCROLL ? "region" : undefined} aria-label={INNER_SCROLL ? "Milestones, scrollable" : undefined}>
        <ol className={`rs-grid${TEXT_STORY ? " rs-plain" : ""}`} aria-label="Orravan, year by year">
          {MILESTONES.map((m) => {
            if (TEXT_STORY) {
              return (
                <li key={m.year} className="rs-card rs-card-plain">
                  <span className="rs-text">
                    <span className="rs-year">{m.year}</span>
                    <span className="rs-title">{m.title}</span>
                    <span className="rs-line">{m.line}</span>
                  </span>
                </li>
              );
            }
            const slot = R4 && m.r4Slot ? m.r4Slot : R3 && m.r3Slot ? m.r3Slot : m.slot;
            const photo = slot ? IMAGES[slot] : undefined;
            return (
              <li key={m.year} className={`rs-card${photo ? "" : " rs-card-marks"}${R3 && m.logos ? " rs-card-logos" : ""}`}>
                {photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={asset(photo.src)} alt={photo.alt} loading="lazy" style={{ objectPosition: m.focus }} />
                )}
                {m.marks && R3 && m.logos && (
                  <ul className="rs-logos" aria-label="Certifications">
                    {m.marks.map((w, i) => (
                      <li key={w}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={asset(m.logos![i])} alt={`${w} certified`} loading="lazy" />
                      </li>
                    ))}
                  </ul>
                )}
                {m.marks && !(R3 && m.logos) && (
                  <ul className="tr-marks" aria-label="Certifications">
                    {m.marks.map((w) => (
                      <li key={w}>
                        <span className="tr-mark" aria-hidden>
                          {initials(w)}
                        </span>
                        <span className="tr-mark-name">{w}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <span className="rs-text">
                  <span className="rs-year">{m.year}</span>
                  <span className="rs-title">{m.title}</span>
                  <span className="rs-line">{m.line}</span>
                </span>
              </li>
            );
          })}
        </ol>
        </div>

        {/* Alex, 8 Dec: one "Meet the team" on the page, the one under
            the team photos, so this one comes out. */}
        {!R4 && (
          <div className="tr-foot">
            <a href={asset("/team")} className="v6-link tx-more tr-more">
              {R3 ? REFINED_STORY.r3Cta : REFINED_STORY.cta}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------ expertise --- */

export function Expertise() {
  return (
    <section id="services" className="rw" aria-labelledby="rw-h">
      <div className="v6-wrap">
        <header className="rx-head rw-head">
          <p className="rx-eyebrow">{EXPERTISE.eyebrow}</p>
          <h2 id="rw-h" className="tx-h2 rx-h2">
            {EXPERTISE.head}
          </h2>
          <p className="rx-copy">{EXPERTISE.copy}</p>
        </header>
        <ul className="rw-grid">
          {EXPERTISE.cards.map((c) => {
            const slot = ALT_CARDS ? c.altSlot : R4 && "r4Slot" in c ? c.r4Slot : R3 && "r3Slot" in c ? c.r3Slot : c.slot;
            const photo = IMAGES[slot];
            return (
              <li key={c.name}>
                <a href={asset(c.href)} className="rw-card">
                  <span className="rw-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(photo.src)} alt={photo.alt} loading="lazy" />
                  </span>
                  <span className="rw-kicker">
                    {c.n} / {c.kicker}
                  </span>
                  <span className="rw-name">{c.name}</span>
                  <span className="rw-line">{c.line}</span>
                  <span className="rw-cta">
                    {EXPERTISE.cta}
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 11l6-6M6 5h5v5" />
                    </svg>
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

/* ----------------------------------------------------- industries --- */

/** Simple drawn marks, one per industry, in the same line style as the
    rest of the site's icons. */
const MARKS: Record<string, React.ReactNode> = {
  Healthcare: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
      <path d="M12 8v6M9 11h6M9 20.5v-3h6v3" />
    </>
  ),
  "Higher Education": (
    <>
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14z" />
      <path d="M6.5 11.5v4c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4M21.5 9.5v5" />
    </>
  ),
  Aerospace: <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />,
  Government: (
    <>
      <path d="M3 9.5 12 4l9 5.5zM4 20.5h16M5.5 18V11M9.5 18V11M14.5 18V11M18.5 18V11" />
    </>
  ),
  "Commercial Real Estate": (
    <>
      <rect x="4" y="3.5" width="10" height="17" rx="1.5" />
      <path d="M14 9.5h4.5a1.5 1.5 0 0 1 1.5 1.5v9.5M7.5 7.5h3M7.5 11h3M7.5 14.5h3M2.5 20.5h19" />
    </>
  ),
  "Industrial Facilities": (
    <>
      <path d="M3 20.5V10l5 3V10l5 3V10l5 3V4.5h3v16zM2 20.5h20" />
    </>
  ),
};

export function Industries() {
  return (
    <section id="industries" className="ri" aria-labelledby="ri-h">
      <div className="v6-wrap">
        <header className="rx-head">
          <p className="rx-eyebrow">{SERVED.eyebrow}</p>
          <h2 id="ri-h" className="tx-h2 rx-h2">
            {SERVED.head.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
        </header>
        <ul className="ri-grid">
          {SERVED.list.map((name) => (
            <li key={name} className="ri-item">
              <span className="ri-icon" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {MARKS[name]}
                </svg>
              </span>
              <span className="ri-name">{name}</span>
            </li>
          ))}
        </ul>
        <div className="ri-foot">
          <a href={asset("/industries")} className="v6-link ri-more">
            {SERVED.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
