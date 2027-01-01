import { createHash } from "node:crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyLine } from "./CopyLine";
import "./handoff.css";

/**
 * A private page that hands a client their finished system: download it,
 * give it to Claude, connect.
 *
 * This repo is public, so nothing here names a client. Each handoff has its
 * own private file host, and the code in the URL says which one. Only codes
 * whose fingerprint is listed below open, so nobody can point this page at a
 * host of their own and have it speak for Madison 4.
 *
 * To add a client: put handoff.json and the files on the host, then add the
 * output of: printf 'the-code' | sha256sum
 */
const CODES = new Set([
  "4abf700ec1ea1eee517208d8a7c89abcff48d9cc288adceea9c2e5596248e54e",
]);

type Handoff = {
  title: string;
  accent: string;
  intro: string;
  download: { heading: string; note: string; label: string; file: string };
  say: string;
  connect: { heading: string; note: string; label: string; href: string };
  extra: { lead: string; label: string; file: string };
  picture: { file: string; alt: string };
};

const hostOf = (code: string) => `https://${code}.higgsfield.app`;

async function load(code: string): Promise<Handoff | null> {
  if (!/^[a-z0-9-]{8,60}$/.test(code)) return null;
  if (!CODES.has(createHash("sha256").update(code).digest("hex"))) return null;
  const res = await fetch(`${hostOf(code)}/handoff.json`, { next: { revalidate: 300 } });
  // Throwing, not a 404: a slow host is not a wrong link.
  if (!res.ok) throw new Error(`Handoff host answered ${res.status}`);
  return res.json();
}

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const h = await load(code);
  if (!h) return { title: "Madison 4", robots: { index: false, follow: false } };
  const title = `${h.title} | Madison 4`;
  const images = [`${hostOf(code)}/${h.picture.file}`];
  return {
    title,
    description: h.intro,
    robots: { index: false, follow: false },
    alternates: { canonical: `/handoff/${code}` },
    openGraph: { title, description: h.intro, images, url: `/handoff/${code}` },
    twitter: { card: "summary_large_image", title, description: h.intro, images },
  };
}

export default async function HandoffPage({ params }: Props) {
  const { code } = await params;
  const h = await load(code);
  if (!h) notFound();
  const at = (file: string) => `${hostOf(code)}/${file}`;

  return (
    <div className="ho">
      <main>
        {/* eslint-disable-next-line @next/next/no-img-element -- an SVG needs no optimising */}
        <img className="ho-logo" src="/m4/logo.svg" alt="Madison 4" width={115} height={20} />
        <div className="ho-mid">
          <h1>
            {h.title}, <em>{h.accent}</em>
          </h1>
          <p>{h.intro}</p>
          <ol>
            <li>
              <h2>{h.download.heading}</h2>
              <p>{h.download.note}</p>
              <div className="ho-row">
                <a className="ho-b ho-go" href={at(h.download.file)} download>
                  {h.download.label}
                </a>
              </div>
            </li>
            <li>
              <h2>Give it to Claude</h2>
              <p>
                Start a new chat, attach the zip and say: <strong>“{h.say}”</strong> Claude asks before it connects anything.
              </p>
              <div className="ho-row">
                <a className="ho-b" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">
                  Open Claude
                </a>
                <CopyLine text={h.say} />
              </div>
            </li>
            <li>
              <h2>{h.connect.heading}</h2>
              <p>{h.connect.note}</p>
              <div className="ho-row">
                <a className="ho-b" href={h.connect.href} target="_blank" rel="noopener noreferrer">
                  {h.connect.label}
                </a>
              </div>
            </li>
          </ol>
        </div>
        <p className="ho-foot">
          {h.extra.lead}{" "}
          <a href={at(h.extra.file)} download>
            {h.extra.label}
          </a>
          . Questions: <a href="mailto:hello@madisonfour.com">hello@madisonfour.com</a>
        </p>
      </main>
      {/* eslint-disable-next-line @next/next/no-img-element -- the picture lives on the client's private file host */}
      <img className="ho-pic" src={at(h.picture.file)} alt={h.picture.alt} />
    </div>
  );
}
