import type { Metadata } from "next";
import { CalEmbed } from "@/components/marketing/CalEmbed";

export const metadata: Metadata = {
  title: "Book a call | Madison 4",
  description: "Fifteen minutes with Nelson. Free, no obligation.",
  alternates: { canonical: "https://madisonfour.com/book" },
  // Reached from client proposals and printed links, not from search.
  robots: { index: false },
};

/**
 * The booking page. Outreach and print link madisonfour.com/book; the
 * calendar is embedded here rather than redirected to so the whole
 * journey stays on-domain and measurable.
 */
export default function BookPage() {
  return (
    <>
      <section className="bg-[#0E1014]">
        <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-36 text-center sm:px-8 sm:pt-40">
          <p className="mk-label text-[#8295FF]">15 minutes · No obligation</p>
          <h1 className="mx-auto mt-5 max-w-[760px] text-[clamp(34px,5.5vw,60px)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F7F6F2]">
            Book a call with Nelson.
          </h1>
          <p className="mx-auto mt-6 max-w-[520px] text-[16px] leading-relaxed text-[#F7F6F2]/75">
            Bring a question about your project or something you want to build.
            Pick a time that works for you.
          </p>
        </div>
      </section>
      <section className="bg-[#F7F6F2] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1100px]">
          <CalEmbed />
        </div>
      </section>
    </>
  );
}
