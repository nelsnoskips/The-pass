"use client";

import { useEffect, useRef, useState } from "react";
import { FOOTER, NAV, ORRAVAN } from "@/lib/site";
import { IMAGES, asset } from "@/lib/images";

/**
 * On the homepage the bar waits for the entrance: until the plate hands
 * the page over (`html[data-entered="true"]`) it is invisible and
 * untouchable, and from then on it is an ordinary sticky header. Pages
 * without an entrance (team, quote) show it from the start — before,
 * they waited for an entrance that never came and had no header.
 */
export function TopBar({ waits = false }: { waits?: boolean }) {
  return (
    <header data-waits={waits || undefined} className="o-bar v6-bar fixed inset-x-0 top-0 z-50">
      {/* Round 4 follow-up: the row of tabs is gone. One dot menu at the
          top left opens every page, the way Alex's Snap reference does,
          and it is the phone menu too. The Service Portal stays on the
          Services page and in the footer. */}
      <div className="v6-wrap flex h-[64px] items-center gap-3">
        <DotMenu />
        <a href={asset("/")} aria-label={`${ORRAVAN.name} home`} className="shrink-0">
          <Logo className="h-7" />
        </a>
        <div className="ml-auto flex items-center">
          {process.env.NEXT_PUBLIC_ORRAVAN_R4 === "on" ? (
            /* Alex, 13 Dec: the orange tab top right opens the Service Portal. */
            <a href={NAV.portalHref} className="v6-btn v6-btn-sm" target="_blank" rel="noopener noreferrer">
              {NAV.portal}
            </a>
          ) : (
            <a href={asset("/request-quote")} className="v6-btn v6-btn-sm">
              {NAV.request}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

function DotMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        className="v6-dots"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="v6-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 18 18" aria-hidden="true" fill="currentColor">
          {[3, 9, 15].flatMap((y) => [3, 9, 15].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" />))}
        </svg>
      </button>
      {open && (
        <nav id="v6-menu" className="v6-menu" aria-label="Main">
          <a href={asset("/")}>Home</a>
          {NAV.menus.map((menu) => (
            <a key={menu.label} href={asset(menu.href)}>
              {menu.label}
            </a>
          ))}
          <hr />
          <a href={asset("/contact")}>Contact</a>
          <a href={`tel:${ORRAVAN.phone.replace(/\D/g, "")}`}>Call {ORRAVAN.phone}</a>
        </nav>
      )}
    </div>
  );
}

/** The official mark, with the script wordmark standing in until the
    artwork resolves — the bar is never waiting on a file. */
export function Logo({ className, reverse = false }: { className?: string; reverse?: boolean }) {
  const mark = IMAGES[reverse ? "logo-reverse" : "logo-light"];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset(mark.src)} alt={mark.alt} className={className} />
  );
}

export function Footer() {
  return (
    <footer id="close" className="bg-paper text-ink pt-16 lg:pt-24">
      <div className="v6-wrap grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_auto_auto_auto] lg:gap-14">
        {/* The closing line sits in the footer band, as in the reference. */}
        <h2 className="v6-foot-h self-start">
          <span className="block">What could your</span>
          <span className="block">building do better?</span>
        </h2>

        {FOOTER.columns.map((column) => (
          <div key={column.title}>
            <p className="o-ui text-[10px] text-ink-mute">{column.title}</p>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={asset(link.href)} className="text-[13px] text-ink-soft transition-colors hover:text-[var(--orravan-blue)]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <a href={`tel:${ORRAVAN.phone.replace(/\D/g, "")}`} className="block text-[13px] text-ink-soft hover:text-[var(--orravan-blue)]">
            {ORRAVAN.phone}
          </a>
          <a href={`mailto:${ORRAVAN.email}`} className="mt-2 block text-[13px] text-ink-soft hover:text-[var(--orravan-blue)]">
            {ORRAVAN.email}
          </a>
          <a href={NAV.portalHref} className="mt-2 block text-[13px] text-ink-soft hover:text-[var(--orravan-blue)]">
            {NAV.portal}
          </a>
          <p className="mt-5 text-[12px] leading-relaxed text-ink-mute">{FOOTER.copyright}</p>
          <ul className="mt-5 flex gap-4">
            {FOOTER.social.map((name) => (
              <li key={name}>
                <a
                  href={name === "LinkedIn" ? FOOTER.linkedin : asset("/")}
                  aria-label={name}
                  target={name === "LinkedIn" ? "_blank" : undefined}
                  rel={name === "LinkedIn" ? "noopener noreferrer" : undefined}
                  className="text-ink-soft transition-colors hover:text-[var(--orravan-blue)]"
                >
                  <SocialIcon name={name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    LinkedIn: "M4.98 3.5a2.5 2.5 0 1 1-.02 5 2.5 2.5 0 0 1 .02-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.4c0-1.29-.02-2.95-1.9-2.95-1.9 0-2.2 1.4-2.2 2.85V21h-4z",
    X: "M17.5 3h3.2l-7 8 8.3 10h-6.5l-5-6.2L4.6 21H1.4l7.5-8.6L1 3h6.7l4.6 5.7zm-1.1 16h1.8L7.7 4.9H5.8z",
  };
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
