"use client";

import { useEffect, useRef } from "react";

/**
 * Version 2, second pass (Nelson, 8 Dec: "think like Apple").
 *
 * The hero photograph opens as the same rounded picture Version 1 has,
 * then, as the visitor scrolls, the page holds still while the picture
 * grows to fill the screen, settles from a slight zoom, darkens toward
 * the navy, and one line comes up over it. Then it lets go into the blue.
 * Scroll is the only clock: scrolling back plays it backwards.
 *
 * Only on screens 700px and wider, with motion allowed and JavaScript
 * running; everywhere else the plain picture stands, as in Version 1.
 */
export function HeroFilm({ src, alt, focus, line }: { src: string; alt: string; focus: string; line: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 700px)");
    const frame = el.querySelector<HTMLElement>(".ah-frame")!;
    const img = el.querySelector<HTMLElement>(".ah-img")!;
    const veil = el.querySelector<HTMLElement>(".ah-veil")!;
    const say = el.querySelector<HTMLElement>(".ah-line")!;

    let raf = 0;
    let live = false;
    let eased = -1;
    let target = 0;

    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const measure = () => {
      const r = el.getBoundingClientRect();
      const run = Math.max(1, el.offsetHeight - window.innerHeight);
      target = clamp(-r.top / run);
    };

    const paint = (p: number) => {
      const vw = el.clientWidth;
      const inset = Math.min(vw, parseFloat(getComputedStyle(el).getPropertyValue("--ah-inset")) || vw * 0.82);
      const s0 = Math.min(1, inset / vw);
      const grow = ease(clamp(p / 0.62));
      const s = s0 + (1 - s0) * grow;
      frame.style.transform = `scale(${s.toFixed(4)})`;
      frame.style.borderRadius = `${((1 - grow) * 22) / s}px`;
      img.style.transform = `scale(${(1.12 - 0.12 * grow).toFixed(4)})`;
      veil.style.opacity = (ease(clamp((p - 0.4) / 0.4)) * 0.62).toFixed(3);
      const t = ease(clamp((p - 0.55) / 0.3));
      say.style.opacity = t.toFixed(3);
      say.style.transform = `translate3d(0, ${((1 - t) * 28).toFixed(1)}px, 0) scale(${(0.96 + 0.04 * t).toFixed(4)})`;
    };

    const loop = () => {
      raf = 0;
      if (!live) return;
      measure();
      eased = eased < 0 ? target : eased + (target - eased) * 0.14;
      paint(eased);
      if (Math.abs(target - eased) > 0.0005) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const set = () => {
      const on = wide.matches && !still.matches;
      if (on === live) return kick();
      live = on;
      if (on) {
        el.setAttribute("data-live", "");
        eased = -1;
        kick();
      } else {
        el.removeAttribute("data-live");
        for (const n of [frame, img, veil, say]) n.removeAttribute("style");
      }
    };

    set();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", set);
    wide.addEventListener("change", set);
    still.addEventListener("change", set);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", set);
      wide.removeEventListener("change", set);
      still.removeEventListener("change", set);
    };
  }, []);

  return (
    <div ref={root} className="ah">
      <div className="ah-stage">
        <div className="ah-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ah-img" src={src} alt={alt} style={{ objectPosition: focus }} fetchPriority="high" />
          <div className="ah-veil" aria-hidden />
        </div>
        <p className="ah-line" aria-hidden>
          {line}
        </p>
      </div>
    </div>
  );
}
