import { ViewTransitions } from "@/components/ViewTransitions";
import type { Metadata } from "next";
import { DM_Serif_Display, Instrument_Serif, Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/* The measurement ID can be overridden per environment, but falls back
   to the studio's own property so a missing variable can never silently
   switch analytics off in production.

   The gate is what stops `next dev` counting as real sessions — every
   local page load was landing in the same property as live traffic,
   which quietly inflates users and wrecks engagement rates. A local
   production build still reports, which is what you want when checking
   the tag itself. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-FCXWZB4R7M";
const GA_ENABLED = process.env.NODE_ENV === "production" && GA_ID.length > 0;

export const metadata: Metadata = {
  metadataBase: new URL("https://madisonfour.com"),
  title: "Madison 4 | AI systems for consumer brands",
  description:
    "AI systems for consumer brands. Operations, marketing and sales in one system that sells.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Madison 4",
    description: "AI systems for consumer brands.",
    type: "website",
    url: "https://madisonfour.com",
    siteName: "Madison 4",
    images: [{ url: "/m4/og.jpg", width: 1200, height: 630, alt: "Madison 4: AI systems for consumer brands." }],
  },
  /* Without this block X falls back to a small thumbnail. */
  twitter: {
    card: "summary_large_image",
    title: "Madison 4",
    description: "AI systems for consumer brands.",
    images: ["/m4/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${instrumentSerif.variable} ${inter.variable}`}
      // Each concept's hero adds its own class here before first paint
      // so the still frame never flashes. That is a deliberate
      // divergence from the server's markup, and the only one.
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <ViewTransitions />
        {children}
      </body>
      {GA_ENABLED && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
