"use client";

import { useEffect, useRef, useState } from "react";
import { CHAPTERS, STORY } from "@/lib/company";
import { IMAGES, asset } from "@/lib/images";

/**
 * The history as a row of tall photo cards you swipe through, the way a
 * product page shows its range (Nelson, 1 Dec: "can we make that any
 * better for one of the versions?"). One card per year, the year large,
 * the title under it. The row starts on the page's column and runs off
 * the right edge, so it reads as "there is more". Arrows on wide screens,
 * a swipe on a phone; every card is a plain list item, so the history
 * still reads top to bottom without the row.
 */
function initials(words: string) {
  return words
    .split(" ")
    .map((w) => w[0])
    .join("");
}

export function TimelineRail() {
  const row = useRef<HTMLOListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <section id="story" className="tx tr" aria-labelledby="tx-h">
      <div className="v6-wrap tx-in">
        <header className="tx-head">
          <h2 id="tx-h" className="tx-h2">
            {STORY.head.join(" ")}
          </h2>
          <p className="tx-sub">One truck became a union shop of fifty.</p>
        </header>
      </div>

      <ol ref={row} className="tr-row" aria-label="Orravan, year by year">
        {CHAPTERS.map((c) => {
          const photo = c.slot ? IMAGES[c.slot] : undefined;
          return (
            <li key={c.id} className={`tr-card${photo ? "" : " tr-card-marks"}`}>
              {photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(photo.src)} alt={photo.alt} loading="lazy" style={{ objectPosition: c.focus }} />
              )}
              {c.words && (
                <ul className="tr-marks" aria-label="Certifications">
                  {c.words.map((w) => (
                    <li key={w}>
                      <span className="tr-mark" aria-hidden>
                        {initials(w)}
                      </span>
                      <span className="tr-mark-name">{w}</span>
                    </li>
                  ))}
                </ul>
              )}
              <span className="tr-text">
                <span className="tr-year">{c.year}</span>
                <span className="tr-title">{c.title}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="v6-wrap tr-foot">
        <a href={asset("/team")} className="v6-link tx-more tr-more">
          {STORY.cta}
        </a>
        <div className="tr-arrows">
          <button type="button" className="tr-arrow" onClick={() => step(-1)} disabled={atStart} aria-label="Earlier years">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M13 8H3M7 4 3 8l4 4" />
            </svg>
          </button>
          <button type="button" className="tr-arrow" onClick={() => step(1)} disabled={atEnd} aria-label="Later years">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
