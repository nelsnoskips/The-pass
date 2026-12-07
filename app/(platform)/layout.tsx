import type { Metadata, Viewport } from "next";
import { PLATFORM_BG } from "@/lib/platform/app-icon";
import { Geist_Mono } from "next/font/google";
import "./platform.css";

/* The platform's own typeface pair, scoped here so restaurant sites and
   the studio site never load it: a precise grotesk for words, its mono
   for every number a host scans. */
const mono = Geist_Mono({ variable: "--font-pf-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "The Pass",
  robots: { index: false, follow: false },
  /* Add to Home Screen on iPad and iPhone opens The Pass full screen,
     with its own icon and name, instead of a Safari tab. */
  manifest: "/platform.webmanifest",
  appleWebApp: { capable: true, title: "The Pass", statusBarStyle: "black" },
  icons: { apple: [{ url: "/platform-icon.png?size=180", sizes: "180x180", type: "image/png" }] },
};

export const viewport: Viewport = {
  themeColor: PLATFORM_BG,
};

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return <div className={`pf ${mono.variable}`}>{children}</div>;
}
