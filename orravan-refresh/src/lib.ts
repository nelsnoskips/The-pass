// Prefix a site path with the deploy base (e.g. /orravan-refresh/).
export const url = (p: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:|tel:|mailto:|#)/.test(p)) return p;
  return `${base}${p.startsWith("/") ? p : "/" + p}`;
};

export const PHONE = { label: "(855) ORR-AVAN", href: "tel:855-677-2826" };
export const EMAIL = "info@orravan.ai";

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  {
    label: "Services",
    href: "/services/",
    children: [
      { label: "Building Automation Systems", href: "/services/building-automation-systems/" },
      { label: "HVAC Systems", href: "/services/hvac-systems/" },
      { label: "Support", href: "/services/support/" },
    ],
  },
  { label: "Inventory", href: "/all-products/" },
  { label: "Contact Us", href: "/contact-us/" },
  { label: "Service Portal", href: "https://portal.orravan.ai/" },
];
