"use client";

import { useEffect, useRef } from "react";

/**
 * The number strip under the hero (motion preview, Nelson, 1 Dec).
 * Only figures already on the site: the founding year in the hero, the
 * fifty on the team in the history (Alex, 13 Oct), the SBE and MBE
 * certifications (2018). The page ships the final numbers, so a reader
 * with no script or with reduced motion sees them as they are; the count
 * runs once, when the strip comes into view.
 */
const STATS = [
  { value: 2014, from: 2004, label: "Delivering since" },
  { value: 50, from: 0, label: "People on the team" },
  { text: "SBE + MBE", label: "Certified" },
] as const;

function Count({ value, from }: { value: number; from: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.textContent = String(from);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Already scrolled past (a jump to a later section): show the number.
        if (entry.boundingClientRect.bottom < 0) {
          io.disconnect();
          node.textContent = String(value);
          return;
        }
        if (entry.intersectionRatio < 0.5) return;
        io.disconnect();
        const start = performance.now();
        const run = (t: number) => {
          const k = Math.min(1, (t - start) / 1400);
          const eased = 1 - Math.pow(1 - k, 3);
          node.textContent = String(Math.round(from + (value - from) * eased));
          if (k < 1) raf = requestAnimationFrame(run);
        };
        raf = requestAnimationFrame(run);
      },
      { threshold: [0, 0.5] },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, from]);
  return <span ref={el}>{value}</span>;
}

export function Stats() {
  return (
    <section className="sx" aria-label="Orravan at a glance">
      <dl className="sx-row v6-wrap">
        {STATS.map((s) => (
          <div key={s.label} className="sx-item">
            <dt className="sx-label">{s.label}</dt>
            <dd className="sx-value">{"text" in s ? s.text : <Count value={s.value} from={s.from} />}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
