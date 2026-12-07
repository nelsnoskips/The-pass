import { ImageResponse } from "next/og";

/** The platform's colours, as sRGB, from platform.css (--bg and --brand). */
export const PLATFORM_BG = "#151210";
export const PLATFORM_BRAND = "#c0a070";

/**
 * The restaurant-side home-screen icon: The Pass mark in champagne on the
 * platform's dark ground. Full bleed, so iOS and Android round the
 * corners themselves; the maskable version keeps the mark inside the
 * safe zone.
 */
export function platformIconResponse(size: number, maskable = false): Response {
  const mark = Math.round(size * (maskable ? 0.46 : 0.58));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: PLATFORM_BG }}>
        <svg width={mark} height={mark} viewBox="0 0 32 32" fill="none">
          <path d="M4 22V6h24v16" stroke={PLATFORM_BRAND} strokeWidth="2.6" strokeLinecap="square" />
          {[8, 13.35, 18.65, 24].map((x) => (
            <circle key={x} cx={x} cy="27.4" r="1.7" fill={PLATFORM_BRAND} />
          ))}
        </svg>
      </div>
    ),
    { width: size, height: size, headers: { "cache-control": "public, max-age=86400" } },
  );
}
