import { Footer, TopBar } from "@/components/chrome";
import { Faq } from "@/components/faq";
import { Assist } from "@/components/assist";
import { Hero, Pillars6, Services6, Timeline } from "@/components/home6";

/**
 * The homepage, round 4 (Alex, 1 Dec): everything up to and including
 * "Intelligence, applied", then the FAQ. Controls, Difference and
 * Industries moved to /industries.
 */
export default function Home() {
  return (
    <>
      <TopBar />
      <main className="o-below-bar">
        <Hero />
        <Timeline />
        <Pillars6 />
        <Services6 />
        <Faq />
      </main>
      <Footer />
      <Assist />
    </>
  );
}
