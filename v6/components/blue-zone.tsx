"use client";

import { useEffect, useRef } from "react";

/**
 * Version 2 from the 7 Dec call (ORRAVAN_BLUE=on).
 *
 * Alex: "if everything could scroll on the blue", team included, and
 * "something a little more innovative": a faint grid, and an HVAC system
 * drawn out behind it with cold air going through it. Nelson (8 Dec):
 * take the cue from Apple's iPad Pro page, in Orravan's own colours.
 *
 * One navy field runs from the history to the FAQ. Behind it, a line
 * drawing of an air handler, its ductwork and a chiller stays in view
 * while the sections move over it, drifting a little slower than the
 * page; light-blue dashes run through the ducts as supply air. Each
 * section rises in as it arrives, and headings and alternate cards
 * travel at slightly different speeds, so the scroll feels layered
 * rather than flat. Under reduced motion all of it holds still and
 * every section simply shows.
 */

const RISE = [
  ".tx-head",
  ".rs-card",
  ".tr-foot",
  ".rx-head",
  ".rw-grid > li",
  ".ri-item",
  ".ri-foot",
  ".tc-row",
  ".tc-foot",
  ".fx h2",
  ".fx h2 + p",
  ".fx .o-faq",
].join(",");

/** [selector, pixels of drift across one screen]. Negative runs ahead. */
const DRIFT: [string, number][] = [
  [".rx-head", 36],
  [".rw-grid > li:nth-child(2n)", -42],
  [".rs-card:nth-child(3n+2)", -28],
  [".ri-item:nth-child(2n)", -18],
];

export function BlueZone({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = root.current;
    if (!zone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Rise-in: mark the pieces, then reveal each as it comes into view.
    const risers = Array.from(zone.querySelectorAll<HTMLElement>(RISE));
    risers.forEach((el) => el.setAttribute("data-rise", ""));
    zone.setAttribute("data-live", "");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    risers.forEach((el) => io.observe(el));

    // Parallax: the drawing drifts with the zone, and a few layers move at
    // their own speed. Transforms go on wrappers that nothing else moves.
    const drifters = DRIFT.flatMap(([sel, by]) =>
      Array.from(zone.querySelectorAll<HTMLElement>(sel)).map((el) => ({ el, by })),
    );
    let frame = 0;
    const tick = () => {
      frame = 0;
      const vh = window.innerHeight;
      const r = zone.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      zone.style.setProperty("--bz-p", p.toFixed(4));
      for (const { el, by } of drifters) {
        const b = el.getBoundingClientRect();
        if (b.bottom < -vh * 0.5 || b.top > vh * 1.5) continue;
        const c = (b.top + b.height / 2 - vh / 2) / vh;
        el.style.translate = `0 ${(c * by).toFixed(1)}px`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={root} className="bz">
      <div className="bz-art" aria-hidden>
        <div className="bz-grid" />
        <HvacDrawing />
      </div>
      <div className="bz-body">{children}</div>
    </div>
  );
}

/** A plain line drawing: air handler with its fan and coil, supply and
    return ducts with branches to diffusers, a chiller and its two pipes.
    The "air" paths carry the moving dashes. */
function HvacDrawing() {
  const duct = "M300 330 H1180 M300 390 H1180";
  return (
    <svg className="bz-hvac" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <g className="bz-line">
        {/* Air handler */}
        <rect x="90" y="280" width="210" height="300" rx="6" />
        <path d="M90 360 H300 M90 500 H300" />
        <circle cx="195" cy="430" r="52" />
        <path d="M195 378 C222 400 222 418 195 430 C168 442 168 460 195 482 M143 430 C165 403 183 403 195 430 C207 457 225 457 247 430" />
        <path d="M110 300 l20 40 l20 -40 l20 40 l20 -40 l20 40 l20 -40 l20 40 l20 -40" />
        <path d="M110 540 h170 M110 556 h170" />
        {/* Supply duct with flanges and three branches down to diffusers */}
        <path d={duct} />
        {[420, 560, 700, 840, 980, 1120].map((x) => (
          <path key={x} d={`M${x} 322 V398`} />
        ))}
        {[520, 800, 1080].map((x) => (
          <g key={x}>
            <path d={`M${x - 24} 390 V540 M${x + 24} 390 V540`} />
            <rect x={x - 46} y="540" width="92" height="24" rx="3" />
            <path d={`M${x - 46} 540 L${x + 46} 564 M${x + 46} 540 L${x - 46} 564`} />
          </g>
        ))}
        <path d="M1180 330 C1240 330 1260 350 1260 400 V640 M1180 390 C1210 390 1220 400 1220 430 V640" />
        <rect x="1180" y="640" width="120" height="40" rx="4" />
        {/* Return duct overhead */}
        <path d="M300 170 H1300 M300 222 H1300 M300 170 C250 170 240 200 240 250 V280 M300 222 C290 222 286 240 286 260 V280" />
        {[460, 700, 940, 1180].map((x) => (
          <rect key={x} x={x - 34} y="140" width="68" height="30" rx="3" />
        ))}
        {/* Chiller and the chilled-water loop to the coil */}
        <rect x="560" y="700" width="330" height="130" rx="8" />
        <circle cx="630" cy="765" r="34" />
        <circle cx="820" cy="765" r="34" />
        <path d="M664 765 H786" />
        <path d="M560 735 H150 V580 M560 795 H120 V580" />
        <circle cx="400" cy="735" r="12" />
        <circle cx="330" cy="795" r="12" />
      </g>
      <g className="bz-air">
        <path d="M300 360 H1180 C1225 360 1240 380 1240 420 V640" />
        <path d="M520 360 V560" />
        <path d="M800 360 V560" />
        <path d="M1080 360 V560" />
        <path d="M1300 196 H300 C262 196 262 230 262 280" />
      </g>
      <g className="bz-water">
        <path d="M560 735 H150 V580" />
        <path d="M120 580 V795 H560" />
      </g>
    </svg>
  );
}
