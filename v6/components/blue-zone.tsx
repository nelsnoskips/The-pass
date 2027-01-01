"use client";

import { useEffect, useRef } from "react";

/**
 * Version 2 from the 7 Dec call (ORRAVAN_BLUE=on), second pass.
 *
 * Alex wanted everything from the history to the FAQ on the blue. Nelson
 * (8 Dec) hated the first pass's line drawing and moving air: "think
 * like Apple". So the field is plain navy, and the motion is all in the
 * content, tied to the scroll:
 *
 *  - each headline line lights up from dim to white as it reaches the
 *    middle of the screen, the way Apple's product pages read;
 *  - photographs settle from a slight zoom as they travel up the screen;
 *  - cards and panels fade up once as they arrive;
 *  - behind it all, three soft pools of lighter blue drift very slowly.
 *
 * Under reduced motion none of it runs and everything simply shows.
 */

const RISE = [".rs-card", ".tr-foot", ".rx-copy", ".rw-grid > li", ".ri-item", ".ri-foot", ".tc-row", ".tc-foot", ".fx h2 + p", ".fx .o-faq"].join(",");
const LINES = [".rx-h2 > span", ".tc-head .rx-h2", ".fx h2"].join(",");
const PHOTOS = [".rs-card > img", ".rw-media img"].join(",");

export function BlueZone({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = root.current;
    if (!zone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 },
    );
    risers.forEach((el) => io.observe(el));

    const lines = Array.from(zone.querySelectorAll<HTMLElement>(LINES));
    const photos = Array.from(zone.querySelectorAll<HTMLElement>(PHOTOS));
    const clamp = (v: number) => Math.min(1, Math.max(0, v));

    let frame = 0;
    const tick = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of lines) {
        const b = el.getBoundingClientRect();
        if (b.bottom < -vh * 0.2 || b.top > vh * 1.2) continue;
        // Dim at the bottom of the screen, full white by 55% up.
        const t = clamp((vh * 0.95 - (b.top + b.height / 2)) / (vh * 0.4));
        el.style.opacity = (0.18 + 0.82 * t).toFixed(3);
      }
      for (const el of photos) {
        const b = el.getBoundingClientRect();
        if (b.bottom < -vh * 0.2 || b.top > vh * 1.2) continue;
        // From entering at the bottom to leaving at the top: 1.14 -> 1.
        const t = clamp((vh - b.top) / (vh + b.height));
        el.style.scale = (1.14 - 0.14 * t).toFixed(4);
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
      {/* Nelson (8 Dec): the blue with a few soft spots of lighter blue,
          moving very slowly, so the field feels lit rather than flat. */}
      <div className="bz-glow" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className="bz-body">{children}</div>
    </div>
  );
}
