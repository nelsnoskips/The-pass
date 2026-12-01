import { CHAPTERS, STORY } from "@/lib/company";
import { IMAGES, asset } from "@/lib/images";

/**
 * The history as a grid of photo cards, one per year, all on screen at
 * once inside the page column (Nelson, 1 Dec: "We should be able to fit
 * all of those on and not have it so wide"). Five across on wide screens;
 * on a phone two across with the latest year full width underneath. Every
 * card is a plain list item, so the history still reads top to bottom.
 */
function initials(words: string) {
  return words
    .split(" ")
    .map((w) => w[0])
    .join("");
}

export function TimelineRail() {
  return (
    <section id="story" className="tx tr" aria-labelledby="tx-h">
      <div className="v6-wrap tx-in">
        <header className="tx-head">
          <h2 id="tx-h" className="tx-h2">
            {STORY.head.join(" ")}
          </h2>
          <p className="tx-sub">One truck became a union shop of fifty.</p>
        </header>

        <ol className="tr-row" aria-label="Orravan, year by year">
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

        <div className="tr-foot">
          <a href={asset("/team")} className="v6-link tx-more tr-more">
            {STORY.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
