import { Footer, TopBar } from "@/components/chrome";
import { Faq } from "@/components/faq";
import { Assist } from "@/components/assist";
import { FaqFrame, Hero, Timeline, Work } from "@/components/home6";
import { Stats } from "@/components/stats";
import { TimelineRail } from "@/components/timeline-rail";
import { Expertise, Industries, Story } from "@/components/refined";
import { TeamCarousel } from "@/components/team-carousel";

const REFINED = process.env.NEXT_PUBLIC_ORRAVAN_EDITION === "refined";
/** Alex's round 3 notes on Version 1 (7 Dec). */
const R3 = process.env.NEXT_PUBLIC_ORRAVAN_R3 === "on";

/**
 * The homepage, round 4 (Alex and Nelson, 1 Dec): hero, a short stacked
 * history, the four squares under "Intelligence, applied", then the FAQ.
 * Controls, Difference and Industries moved to /industries.
 */
export default function Home() {
  return (
    <>
      <TopBar />
      <main className="o-below-bar">
        <Hero />
        {/* Round 3: Alex took the number strip out and asked for a
            carousel of the team's headshots. */}
        {R3 ? <TeamCarousel /> : process.env.NEXT_PUBLIC_ORRAVAN_MOTION === "on" && <Stats />}
        {REFINED ? (
          /* Version A, refined (Danny, 2 Dec): six milestones, the four
             services named for what they do, then the industries we serve. */
          <>
            <Story />
            <Expertise />
            <Industries />
          </>
        ) : (
          <>
            {process.env.NEXT_PUBLIC_ORRAVAN_TIMELINE === "rail" ? <TimelineRail /> : <Timeline />}
            <Work />
          </>
        )}
        {/* The FAQ stays on every version: real question-and-answer text
            plus FAQPage data, for AI search (Nelson, 1 Dec). */}
        <FaqFrame>
          <Faq />
        </FaqFrame>
      </main>
      <Footer />
      <Assist />
    </>
  );
}
