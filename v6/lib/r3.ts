import { DEPARTMENTS, TIERS, type Person } from "./company";

/** Alex's round 3 notes and the 7 Dec call (ORRAVAN_R3=on). */
export const R3 = process.env.NEXT_PUBLIC_ORRAVAN_R3 === "on";
/** Alex's 8 Dec notes on Version 1 (ORRAVAN_R4=on). */
export const R4 = process.env.NEXT_PUBLIC_ORRAVAN_R4 === "on";
/** The second version from the 7 Dec call (ORRAVAN_BLUE=on). */
export const BLUE = process.env.NEXT_PUBLIC_ORRAVAN_BLUE === "on";

/** The headshots on a softer grey (7 Dec call). Danny's is also turned
    to face the same way as his brother and father, with the same room
    above his head. The originals stay in /images/team. */
export const teamPhoto = (src: string) => (R3 ? src.replace("/images/team/", "/images/team-soft/") : src);

const DEPT_TAG: Record<string, string> = {
  mechanical: "Mechanical",
  retrofit: "Retrofit",
  automation: "Automation",
  office: "Office",
};

/** The corner tag on each photo (7 Dec call): "Ownership" and
    "Leadership" for those tiers, otherwise the person's discipline. */
export function tagFor(p: Person): string {
  const tier = TIERS.find((t) => t.ids.includes(p.id))?.name;
  if (tier === "Ownership" || tier === "Leadership") return tier;
  const dept = DEPARTMENTS.find((d) => d.people.some((q) => q.id === p.id));
  return (dept && DEPT_TAG[dept.id]) ?? tier ?? "Team";
}
