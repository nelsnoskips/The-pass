import type { Metadata } from "next";
import { CallToAction, PageHero, PageShell } from "@/components/pages";
import { LessDashboard, OneView, ToDecision } from "@/components/sections-a";
import { Record } from "@/components/sections-b";

const LEDE =
  "How Orravan sees a building: every system in one view, a plain-language recommendation when something drifts, and a verified record when it is fixed.";

export const metadata: Metadata = {
  title: "Intelligence — Orravan Mechanical",
  description: LEDE,
};

/**
 * The Intelligence tab. These four sections came off the homepage in
 * round 3 (Alex, 25 Nov) so the homepage reads more simply; they live
 * here, behind the top tab, instead.
 */
export default function IntelligencePage() {
  return (
    <PageShell>
      <PageHero eyebrow="Intelligence" head={["The building knows.", "Now you do."]} lede={LEDE} />
      <OneView />
      <LessDashboard />
      <ToDecision />
      <Record />
      <CallToAction />
    </PageShell>
  );
}
