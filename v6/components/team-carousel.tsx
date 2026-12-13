"use client";

import { useEffect, useState } from "react";
import { DEPARTMENTS, LEADERSHIP } from "@/lib/company";
import { asset } from "@/lib/images";
import { R4, tagFor, teamPhoto } from "@/lib/r3";

/**
 * Meet the team.
 *
 * Round 3 (Alex, 7 Dec): "a revolving carousel of our employee head shot
 * images. Three images at a time that shuffle around every few seconds.
 * (Exclude Navarro's)". On the 7 Dec call it moved down, under the
 * industries and above the FAQ, took the name "Meet the team", and each
 * photo now opens the team page. The order is shuffled on every visit,
 * three new faces come in together, and each carries a corner tag
 * ("Leadership", "Automation") that slides in with it. It pauses on
 * hover or focus, and holds still under reduced motion.
 */

const PEOPLE = [...LEADERSHIP, ...DEPARTMENTS.flatMap((d) => d.people)].filter(
  (p) => p.photo && !p.name.includes("Navarro"),
);

const SHOWN = 3;
const EVERY_MS = 4000;

function shuffled<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function TeamCarousel() {
  const [deck, setDeck] = useState(PEOPLE);
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);

  // Shuffle after the first paint, so the static page and the hydrated
  // one agree.
  useEffect(() => setDeck(shuffled(PEOPLE)), []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setStart((s) => {
        const next = s + SHOWN;
        if (next + SHOWN > PEOPLE.length) {
          setDeck((d) => shuffled(d));
          return 0;
        }
        return next;
      });
    }, EVERY_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const shown = deck.slice(start, start + SHOWN);
  const team = asset("/team");

  return (
    <section
      id="meet-the-team"
      className="tc"
      aria-labelledby="tc-h"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="v6-wrap">
        <header className="rx-head tc-head">
          <p className="rx-eyebrow tc-eyebrow">Our People</p>
          <h2 id="tc-h" className="tx-h2 rx-h2">
            Meet the team.
          </h2>
        </header>
        <ul className="tc-row" aria-live="off">
          {shown.map((p, i) => (
            <li key={`${p.id}-${start}`} className="tc-card" style={{ animationDelay: `${i * 90}ms` }}>
              <a href={team} className="tc-link">
                <span className="tc-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(teamPhoto(p.photo!))} alt="" />
                  <span className="tc-tag" style={{ animationDelay: `${i * 90 + 260}ms` }}>
                    {tagFor(p)}
                  </span>
                </span>
                <span className="tc-name">{p.name}</span>
                <span className="tc-role">{p.role}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="tc-foot">
          <a href={team} className="v6-link tc-more">
            {/* Alex, 8 Dec: "Meet the Whole Team" reads "Meet the Team". */}
            {R4 ? "Meet the team" : "Meet the whole team"}
          </a>
        </div>
      </div>
    </section>
  );
}
