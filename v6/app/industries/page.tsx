import type { Metadata } from "next";
import { CallToAction, PageShell } from "@/components/pages";
import { Controls, Difference, Industries } from "@/components/sections-b";

export const metadata: Metadata = {
  title: "Industries — Orravan Mechanical",
  description:
    "The buildings Orravan serves, the controls graphics its engineers build, and what makes the work different.",
};

/** Round 4 (Alex, 1 Dec): the homepage sections after "Intelligence,
    applied" and before the FAQ, moved to a page of their own. */
export default function IndustriesPage() {
  return (
    <PageShell>
      <Industries />
      <Controls />
      <Difference />
      <CallToAction />
    </PageShell>
  );
}
