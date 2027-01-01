import type { NextConfig } from "next";
import path from "path";

/**
 * The mock builds as a fully static bundle so it can be hosted the way
 * the studio hosts every mock for client review: exported once, dropped
 * under a path, no server.
 *
 * MOCK_BASE sets that path at build time, e.g.
 *   MOCK_BASE=/spec/orravan-thread npm run build
 * writes an `out/` whose assets all resolve under /spec/orravan-thread.
 */
const base = process.env.MOCK_BASE ?? "";

/** Round 4 builds the same site three ways (light, blue, signature).
    ORRAVAN_STYLE picks one at build time; the default is blue. */
const style = process.env.ORRAVAN_STYLE ?? "blue";

/** ORRAVAN_TILES=icons swaps the four photograph squares under
    "Intelligence, applied" for drawn icons (Nelson, 1 Dec). */
const tiles = process.env.ORRAVAN_TILES ?? "photos";

/** ORRAVAN_MOTION=on adds the scroll motion and the number strip, on one
    preview only for now (Nelson, 1 Dec). */
const motion = process.env.ORRAVAN_MOTION ?? "off";

/** ORRAVAN_TIMELINE=rail shows the history as swipeable photo cards. */
const timeline = process.env.ORRAVAN_TIMELINE ?? "list";

/** ORRAVAN_EDITION=refined builds Version A with Danny's refinements (2 Dec). */
const edition = process.env.ORRAVAN_EDITION ?? "review";

/** Refined variants (Nelson, 3 Dec): ORRAVAN_STORY=text shows the history
    milestones as words only, like Danny's mockups; ORRAVAN_CARDS=alt uses
    a second set of Orravan job photos on the expertise cards. */
const story = process.env.ORRAVAN_STORY ?? "photos";
const cards = process.env.ORRAVAN_CARDS ?? "current";

/** ORRAVAN_R3=on applies Alex's round 3 notes on Version 1 (7 Dec):
    the hero line, no number strip, a headshot carousel, the green
    chiller on the first card, the history scrolling inside the blue
    band, and the real SBE and MBE logos. */
const r3 = process.env.ORRAVAN_R3 ?? "off";

/** ORRAVAN_BLUE=on builds the second version from the 7 Dec call with
    Alex: everything from the history down to the FAQ on one blue field,
    with parallax and a faint HVAC drawing behind it, after Apple's
    iPad Pro page (Nelson, 8 Dec). Needs ORRAVAN_R3=on. */
const blue = process.env.ORRAVAN_BLUE ?? "off";

/** ORRAVAN_R4=on applies Alex's 8 Dec notes on Version 1: one blue field
    from the history to the FAQ, the FAQ closed, one "Meet the team". */
const r4 = process.env.ORRAVAN_R4 ?? "off";

const nextConfig: NextConfig = {
  output: "export",
  basePath: base,
  env: { NEXT_PUBLIC_BASE_PATH: base, NEXT_PUBLIC_ORRAVAN_STYLE: style, NEXT_PUBLIC_ORRAVAN_TILES: tiles, NEXT_PUBLIC_ORRAVAN_MOTION: motion, NEXT_PUBLIC_ORRAVAN_TIMELINE: timeline, NEXT_PUBLIC_ORRAVAN_EDITION: edition, NEXT_PUBLIC_ORRAVAN_STORY: story, NEXT_PUBLIC_ORRAVAN_CARDS: cards, NEXT_PUBLIC_ORRAVAN_R3: r3, NEXT_PUBLIC_ORRAVAN_BLUE: blue, NEXT_PUBLIC_ORRAVAN_R4: r4 },
  // The repo's root lockfile makes Next infer the workspace root one
  // level up, which drags the studio app's middleware into this build.
  turbopack: { root: path.join(__dirname) },
};

export default nextConfig;
