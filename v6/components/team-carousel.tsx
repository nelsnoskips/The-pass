"use client";

import { useEffect, useState } from "react";
import { DEPARTMENTS, LEADERSHIP } from "@/lib/company";
import { asset } from "@/lib/images";

/**
 * Round 3 (Alex, 7 Dec): "a revolving carousel of our employee head shot
 * images. Three images at a time that shuffle around every few seconds.
 * (Exclude Navarro's)". Everyone with a headshot except the three
 * Navarros, three at a time, moving on by one every few seconds. It
 * pauses on hover or focus, and holds still under reduced motion.
 */

const PEOPLE = [...LEADERSHIP, ...DEPARTMENTS.flatMap((d) => d.people)].filter(
  (p) => p.photo && !p.name.includes("Navarro"),
);

const SHOWN = 3;
const EVERY_MS = 3500;

export function TeamCarousel() {
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStart((s) => (s + 1) % PEOPLE.length), EVERY_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const shown = Array.from({ length: SHOWN }, (_, i) => PEOPLE[(start + i) % PEOPLE.length]);

  return (
    <section
      className="tc"
      aria-labelledby="tc-h"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="v6-wrap">
        <p id="tc-h" className="rx-eyebrow tc-eyebrow">
          Our People
        </p>
        <ul className="tc-row" aria-live="off">
          {shown.map((p, i) => (
            <li key={`${p.id}-${start}-${i}`} className="tc-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(p.photo!)} alt={p.name} />
              <span className="tc-name">{p.name}</span>
              <span className="tc-role">{p.role}</span>
            </li>
          ))}
        </ul>
        <div className="tc-foot">
          <a href={asset("/team")} className="v6-link tc-more">
            Meet the team
          </a>
        </div>
      </div>
    </section>
  );
}
