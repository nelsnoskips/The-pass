/**
 * Version A, refined (Danny's creative direction, 2 Dec, sent by Alex).
 * "Move forward with Version A and refine the messaging rather than
 * redesign": a timeless history heading, six milestones, the four
 * services named for what they do, short confident lines, and a new
 * industries section above the FAQ.
 *
 * Danny gave two wordings for the history; this uses his first ("The
 * Orravan Story") and keeps the second here so it can be swapped in.
 * He asks that the milestones and industry claims be verified before
 * anything is published, so treat every line below as his wording, not
 * yet checked.
 */

export const REFINED_HERO_SUB = "Complex buildings. Uncompromising expertise.";

export const REFINED_STORY = {
  eyebrow: "The Orravan Story",
  head: ["Built on expertise.", "Driven by excellence."],
  copy: "From a single service truck to a multidisciplinary commercial mechanical and building automation company. Built with purpose since 2014.",
  cta: "Our people. Our story.",
  /** The 7 Dec call (Alex): the link reads "Meet the team". */
  r3Cta: "Meet the team",
} as const;

/** Danny's second wording, same six years. Not shown. */
export const REFINED_STORY_ALT = {
  eyebrow: "Our Journey",
  head: ["Built on experience.", "Always evolving."],
  copy: "What began with a single service truck has evolved into an integrated mechanical and building automation company.",
  cta: "Meet the people behind Orravan",
  milestones: [
    ["2014", "Where it began", "Orravan established."],
    ["2016", "Beyond mechanical", "Building automation and controls."],
    ["2018", "Expanding opportunities", "SBE and MBE certifications."],
    ["2020", "Building infrastructure", "Our dedicated facility."],
    ["2023", "Investing in people", "Union craftsmanship and technical expertise."],
    ["2025", "Growing capabilities", "Expanding our team and expertise."],
  ],
} as const;

export type Milestone = {
  year: string;
  title: string;
  line: string;
  /** A photo slot in lib/images.ts; 2018 shows the certification marks. */
  slot?: string;
  marks?: string[];
  /** The certification logos Alex sent (7 Dec), same order as marks. */
  logos?: string[];
  /** The photo on the round 3 builds, where it differs. */
  r3Slot?: string;
  /** The photo on Version 1 once Alex's 12 Dec photos are in (ORRAVAN_R4=on). */
  r4Slot?: string;
  focus?: string;
};

export const MILESTONES: Milestone[] = [
  { year: "2014", title: "The foundation", line: "Orravan established.", slot: "story-2014", focus: "50% 30%" },
  { year: "2016", title: "Technical expansion", line: "Building automation and controls.", slot: "story-2016", focus: "50% 50%" },
  { year: "2018", title: "Industry recognition", line: "SBE and MBE certifications.", marks: ["Small Business Enterprise", "Minority Business Enterprise"], logos: ["/images/certs/sbe-framed.webp", "/images/certs/mbe-framed.webp"] },
  { year: "2020", title: "Operational expansion", line: "Dedicated company facility.", slot: "story-2020", focus: "50% 35%" },
  { year: "2023", title: "Workforce investment", line: "Union craftsmanship.", slot: "story-2023", r3Slot: "story-2023-crew", r4Slot: "story-2023-field", focus: "50% 35%" },
  { year: "2025", title: "Continued growth", line: "A team of fifty.", slot: "story-2024", r4Slot: "story-2025-training", focus: "50% 55%" },
];

/** altSlot: the second photo set (ORRAVAN_CARDS=alt), all Orravan's own
    job photos not otherwise on that homepage. */
export const EXPERTISE = {
  eyebrow: "Our Expertise",
  head: "Where mechanical meets intelligence.",
  copy: "Integrated mechanical and building automation solutions for complex commercial environments.",
  cta: "Explore capabilities",
  cards: [
    { n: "01", kicker: "Modernization", name: "Mechanical Retrofit", line: "Modernizing infrastructure. Extending asset life.", slot: "service-hvac", altSlot: "difference-experience", r3Slot: "difference-experience", href: "/services/hvac" },
    { n: "02", kicker: "Intelligence", name: "Building Automation", line: "Intelligent control. Complete system visibility.", slot: "service-automation", altSlot: "difference-software", r4Slot: "service-automation-alex", href: "/services/building-automation" },
    { n: "03", kicker: "Reliability", name: "Mechanical Service", line: "Technical expertise when performance matters.", slot: "decision-field", altSlot: "story-2023", r3Slot: "story-2023", href: "/services/support" },
    { n: "04", kicker: "Asset Performance", name: "Preventive Maintenance", line: "Protecting assets. Preserving performance.", slot: "service-monitoring", altSlot: "decision-remote", href: "/services/support" },
  ],
} as const;

export const SERVED = {
  eyebrow: "Industries We Serve",
  head: ["Complex environments.", "Proven expertise."],
  cta: "Explore our experience",
  list: ["Healthcare", "Higher Education", "Aerospace", "Government", "Commercial Real Estate", "Industrial Facilities"],
} as const;
