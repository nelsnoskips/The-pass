import { createHash } from "node:crypto";

/**
 * Where a client's finished system is kept.
 *
 * This repo is public, so nothing here names a client. Each handoff has its
 * own private file host, and the code in the URL says which one. Only codes
 * whose fingerprint is listed below open, so nobody can point our pages or
 * connector at a host of their own and have it speak for Madison 4.
 *
 * To add a client: put handoff.json and the files on the host, then add the
 * output of: printf 'the-code' | sha256sum
 */
const CODES = new Set([
  "4abf700ec1ea1eee517208d8a7c89abcff48d9cc288adceea9c2e5596248e54e",
]);

export type Handoff = {
  title: string;
  accent: string;
  intro: string;
  download: { heading: string; note: string; label: string; file: string };
  say: string;
  connect: { heading: string; note: string; label: string; href: string };
  extra: { lead: string; label: string; file: string };
  picture: { file: string; alt: string };
};

export const hostOf = (code: string) => `https://${code}.higgsfield.app`;

export const isHandoff = (code: string, codes: ReadonlySet<string> = CODES) =>
  /^[a-z0-9-]{8,60}$/.test(code) && codes.has(createHash("sha256").update(code).digest("hex"));

export async function loadHandoff(code: string): Promise<Handoff | null> {
  if (!isHandoff(code)) return null;
  const res = await fetch(`${hostOf(code)}/handoff.json`, { next: { revalidate: 300 } });
  // Throwing, not a 404: a slow host is not a wrong link.
  if (!res.ok) throw new Error(`Handoff host answered ${res.status}`);
  return res.json();
}

/** The client's guide for Claude, as it is on their host right now. */
export async function loadGuide(code: string): Promise<string> {
  const file = (await loadHandoff(code))?.extra.file;
  if (!file || !/^[\w-]+\.md$/.test(file)) throw new Error("This handoff has no guide");
  const res = await fetch(`${hostOf(code)}/${file}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
  // The host answers some missing files with a web page, which is not a guide.
  if (!res.ok || !res.headers.get("content-type")?.startsWith("text/markdown")) throw new Error(`Guide host answered ${res.status}`);
  return res.text();
}
