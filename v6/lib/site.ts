/**
 * Orravan — direction 2: "The building knows. Now you do."
 *
 * The same company told as a product story: one signal (Zone 4B running
 * warm on 4/23) is detected, explained in plain language, assigned,
 * corrected, verified and documented — and the page is the record of
 * it. Every time, name and number below appears in the mock, so the
 * sections, the work order and the footer can never disagree.
 */

export const ORRAVAN = {
  name: "Orravan",
  fullName: "Orravan Mechanical",
  domain: "orravan.ai",
  phone: "(855) 677-2826",
  /** The address on Orravan's current site. */
  email: "info@orravan.ai",
  license: "License #1025455",
  hours: "Mon–Fri, 8am–5pm",
  address: ["3323 E. 59th St.", "Long Beach, CA 90805"],
} as const;

/** The quote page: the same fields as orravan.ai/request-quote, so
    nothing the office relies on goes missing in the move. */
export const QUOTE = {
  head: ["Request", "a quote."],
  copy: "Tell us about the building and what it needs. Our team will get back to you to scope the work.",
  sent: "Thanks. Your request is with our team, and we'll be in touch soon.",
  failed: "Sorry, that didn't go through. Please call us at (855) 677-2826 or email info@orravan.ai.",
  /** Existing ServiceTrade customers can open a request in the portal,
      which lands straight in dispatch. */
  portal: "Request service in the Service Portal",
} as const;

export const NAV = {
  /** Where each menu item goes. Paths are site-relative; "/#…" jumps to
      a homepage section from any page. Company became Team on 21 Oct. */
  menus:
    process.env.NEXT_PUBLIC_ORRAVAN_R3 === "on"
      ? /* The 7 Dec call (Alex): About and Team first, Services, the
           automation page, Industries, Inventory kept for reference;
           Intelligence comes out. */
        [
          { label: "About", href: "/about" },
          { label: "Team", href: "/team" },
          { label: "Services", href: "/services" },
          { label: "Automation", href: "/services/building-automation" },
          { label: "Industries", href: "/industries" },
          { label: "Inventory", href: "/inventory" },
        ]
      : [
          { label: "Intelligence", href: "/intelligence" },
          { label: "Services", href: "/services" },
          { label: "Industries", href: "/industries" },
          { label: "Inventory", href: "/inventory" },
          { label: "About", href: "/about" },
          { label: "Team", href: "/team" },
        ],
  /** The quick row under the bar: each one lands on the part of the
      homepage it names. HVAC and Inventory land on their own cards in
      Services, which light up when arrived at. */
  quick: [
    { label: "Automation", href: "/industries#controls" },
    { label: "HVAC", href: "/#service-hvac" },
    { label: "Monitoring", href: "/#service-monitoring" },
    { label: "Inventory", href: "/#service-inventory" },
  ],
  portal: "Service Portal",
  /** The customer login on Orravan's current site (Alex, 13 Oct). */
  portalHref: "https://portal.orravan.ai/",
  request: "Request Service",
} as const;

/** The entrance: blue plate, mark, two doors, then the headline. */
export const ENTRANCE = {
  cue: "Scroll to enter",
  headA: "Delivering senior level",
  headB: "service since 2014.",
  /* Service delivery leads. The intelligence is how the work gets done,
     not what is being sold — that ordering is the whole reposition. */
  body:
    "Commercial mechanical and HVAC, delivered by trained trades who stay with the job to resolution. Retrofit, automation, service and maintenance, backed by the intelligence to see what a building needs before it asks.",
  primary: "Request service",
  /* Alex, 13 Dec: "Start a project" reads "Request Service" on Version 1. */
  secondary: process.env.NEXT_PUBLIC_ORRAVAN_R4 === "on" ? "Request Service" : "Start a project",
  anchor: "Who we are",
  /* Directly under the headline, per the 2 Oct call: the number to
     call and the licence that says they are allowed to do the work. */
  phone: ORRAVAN.phone,
  phoneHref: "tel:+18556772826",
  license: ORRAVAN.license,
} as const;

/**
 * The four pillars, directly below the hero.
 *
 * They replace the three live-condition chips that used to float beside
 * the mark. Those read as a product demo at the moment the page should
 * be saying what Orravan does — and a visitor who wants HVAC service
 * should not have to infer it from a supply-fan status.
 */
export const PILLARS = [
  {
    name: "Retrofit",
    href: "/services/hvac",
    detail: "Mechanical retrofits that lift performance, reliability and comfort in buildings already running.",
  },
  {
    name: "Automation",
    href: "/services/building-automation",
    detail: "Building automation and DDC controls: upgrades, integration, programming and support.",
  },
  {
    name: "Service",
    href: "/services/support",
    detail: "Commercial HVAC service with people who know the building before they arrive.",
  },
  {
    name: "Maintenance",
    href: "/services/support",
    detail: "Planned maintenance that finds the problem while it is still small.",
  },
] as const;

export const VIEW = {
  head: ["One view.", "Every system."],
  layers: [
    { n: "01", label: "Occupied space", detail: "People and comfort" },
    { n: "02", label: "Controls", detail: "Automation and insight" },
    { n: "03", label: "Mechanical", detail: "Equipment and energy" },
  ],
} as const;

/** The signal the whole page follows. */
export const SIGNAL = {
  head: ["Less dashboard.", "More direction."],
  copy: "Plain language. Clear priorities. Recommended next steps.",
  cta: "See how it works",
  eyebrow: "Priority signal",
  title: "Zone 4B Temperature High",
  priority: "High",
  meaning:
    "Space temperature is above comfort range. Affecting occupied hours.",
  action:
    "Check air delivery position and reheat valve. Verify space sensor calibration.",
  buttons: ["View details", "Create work order"],
  nav: ["Overview", "Signals", "Systems", "Inventory", "Reports"],
} as const;

export const DECISION = {
  head: ["From signal", "to decision."],
  copy: "People. Process. Performance.",
  cta: "Our service approach",
  steps: [
    {
      n: "01",
      role: "Remote specialist",
      detail: "We review your signal and guide the path.",
      slot: "decision-remote",
    },
    {
      n: "02",
      role: "Field technician",
      detail: "On-site inspection. Documents findings. Restores performance.",
      slot: "decision-field",
    },
    {
      n: "03",
      role: "Client confirmation",
      detail: "You receive the action and full documentation.",
      slot: "decision-client",
    },
  ],
} as const;

export const RESOLUTION = {
  head: ["Resolution", "you can see."],
  copy: "Verified performance. Documented results. Confidence in every detail.",
  card: {
    status: "Verified",
    title: "Zone 4B Temperature High",
    state: "Resolved",
    note: "Temperature returned to comfort range.",
    stamp: "4/23/2025 8:41 AM",
    who: "Technician: J. Martinez",
  },
} as const;

export const SERVICES = {
  head: ["Intelligence,", "applied."],
  cta: "Explore services",
  items: [
    {
      name: "Building automation",
      detail: "Smarter controls. Better outcomes.",
      slot: "service-automation",
      href: "/services/building-automation",
    },
    {
      name: "HVAC systems",
      detail: "Reliable systems. Efficient operation.",
      slot: "service-hvac",
      href: "/services/hvac",
    },
    {
      name: "Remote monitoring",
      detail: "24/7 coverage. Early issue detection.",
      slot: "service-monitoring",
      href: "/services/support",
    },
    {
      name: "Inventory & fabrication",
      detail: "Right parts. Right when you need them.",
      slot: "service-inventory",
      href: "/inventory",
    },
  ],
} as const;

/** The controls team's work. Each image is a clean render of a real
    building automation graphic the team built — recreated with
    Higgsfield from Orravan's own screens (Alex, 8 Oct), so the
    equipment and piping are theirs but the labels, point tables and
    client logos are gone. Client sites stay unnamed: two of the three
    are a jail and a police department. */
export const CONTROLS = {
  head: ["Every system,", "drawn by our engineers."],
  copy: "Our controls team builds the graphics building operators work from, laid out the way each system is actually piped.",
  note: "Illustrations recreated from building automation graphics our team built for government and education projects.",
  items: [
    {
      name: "Chiller plant",
      detail: "Three chillers, their pumps, and the chilled and condenser water loops on one screen.",
      src: "/images/41-controls-chiller-plant.webp",
      alt: "Three centrifugal chillers with blue chilled water piping, inline pumps and green condenser water lines",
    },
    {
      name: "Cooling towers",
      detail: "Every tower cell and condenser pump, with the makeup water line.",
      src: "/images/42-controls-cooling-towers.webp",
      alt: "Five cooling tower cells with green condenser water headers and a bank of pumps",
    },
    {
      name: "Air terminal",
      detail: "The damper, controller and reheat coil that run a single zone.",
      src: "/images/43-controls-air-handler.webp",
      alt: "A VAV terminal unit with its damper, controller and hot water reheat coil",
    },
    {
      name: "Heating hot water",
      detail: "The boiler, circulating pumps, and the supply and return loop.",
      src: "/images/44-controls-hot-water.webp",
      alt: "A boiler with two red circulating pumps and the supply and return piping",
    },
  ],
} as const;

export const DIFFERENCE = {
  head: ["Software sees.", "Experience decides."],
  copy: "Intelligence and field expertise—working together for your building.",
  cta: "Our difference",
} as const;

export const TEAM = {
  head: ["Build what", "buildings become."],
  copy: "Controls. Mechanical. Software. Service. One team. One purpose.",
  primary: "Meet the team",
  secondary: "Explore careers",
} as const;

export const INDUSTRIES = {
  head: ["Built for", "every industry."],
  copy: "Healthcare to government. The building changes; the standard does not.",
  /* `focus` is the vertical object-position for each plate, chosen one
     photograph at a time from rendered crops at the live band aspect
     (see README, "Matching a mock"). The band is far wider than the
     source, so a single shared value clips somebody in every frame. */
  tabs: [
    { name: "Healthcare", slot: "industry-healthcare", focus: "50%" },
    { name: "Commercial", slot: "industry-commercial", focus: "70%" },
    { name: "Education", slot: "industry-education", focus: "45%" },
    { name: "Hospitality", slot: "industry-hospitality", focus: "50%" },
    { name: "Data centers", slot: "industry-data-centers", focus: "50%" },
    { name: "Government", slot: "industry-government", focus: "50%" },
  ],
} as const;

export const RECORD = {
  head: ["Client record.", "Complete.", "Verified."],
  order: "Work Order # WO-267812",
  subject: "Zone 4B Temperature High",
  cta: "View full history",
  steps: [
    {
      stage: "Detected",
      time: "4/23/2025 8:35 AM",
      detail: "System detected high temperature.",
    },
    {
      stage: "Assigned",
      time: "4/23/2025 8:40 AM",
      detail: "Assigned to J. Martinez.",
    },
    {
      stage: "Action taken",
      time: "4/23/2025 8:45 AM",
      detail: "Reheat valve adjusted. Sensor calibrated.",
    },
    {
      stage: "Verified",
      time: "4/23/2025 8:52 AM",
      detail: "Performance verified in the range.",
    },
    {
      stage: "Documents complete",
      time: "4/23/2025 8:55 AM",
      detail: "All documents uploaded. Record complete.",
    },
  ],
} as const;

export const CLOSE = {
  head: ["What could your", "building do better?"],
} as const;

export const FOOTER = {
  columns: [
    {
      title: "Solutions",
      links: [
        { label: "Automation", href: "/services/building-automation" },
        { label: "HVAC", href: "/services/hvac" },
        { label: "Monitoring", href: "/services/support" },
        { label: "Inventory", href: "/inventory" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Our team", href: "/team" },
        { label: "Careers", href: "/team#careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  /** Their LinkedIn, from the current site's footer. */
  linkedin: "https://www.linkedin.com/company/orravan-mechanical-inc.",
  social: ["LinkedIn"],
  copyright: "© 2026 Orravan.ai, Inc. All rights reserved.",
} as const;

/**
 * The FAQ. Orravan's own answers, supplied 3 Sep 2026, edited only for
 * punctuation. Rendered as an accordion and, separately, as FAQPage
 * structured data — the second is what actually feeds Google's rich
 * results and the AI answer engines, and is the substance behind the
 * SEO/AEO line in the agreement rather than a talking point.
 */
export const FAQ = {
  head: ["Frequently asked", "questions."],
  copy: "The things people ask before they call. If yours is not here, call it in.",
  items: [
    {
      q: "What services does Orravan Mechanical provide?",
      a: "Orravan Mechanical provides commercial mechanical and HVAC services, including mechanical retrofits, building automation and controls, HVAC service, maintenance, and project support.",
    },
    {
      q: "What types of facilities does Orravan Mechanical work on?",
      a: "We work with commercial and institutional facilities — healthcare, hospitality, education, government, data centers and more — and provide customized mechanical solutions based on each building's operational needs.",
    },
    {
      q: "Does Orravan Mechanical provide HVAC retrofits?",
      a: "Yes. We specialize in mechanical retrofit projects designed to improve system performance, reliability, efficiency, and overall building comfort.",
    },
    {
      q: "Does Orravan Mechanical provide building automation and controls services?",
      a: "Yes. Our team provides building automation and controls solutions, including system upgrades, DDC controls, equipment integration, programming, and support.",
    },
    {
      q: "Does Orravan Mechanical offer preventative maintenance and service?",
      a: "Yes. We offer ongoing mechanical service and support to help maintain HVAC equipment, improve reliability, and identify potential issues before they become major problems.",
    },
    {
      q: "Does Orravan Mechanical work with general contractors?",
      a: "Yes. We regularly collaborate with general contractors, owners, engineers, and other project stakeholders throughout the construction process.",
    },
    {
      q: "How does Orravan Mechanical prioritize safety?",
      a: "Orravan Mechanical is committed to maintaining safe job sites through proper planning, training, communication, and adherence to industry safety standards. We work to protect our employees, clients, project partners, and the facilities we serve while delivering every project safely and reliably.",
    },
    {
      q: "What makes Orravan Mechanical different?",
      a: "Orravan Mechanical focuses on delivering reliable outcomes through technical expertise, strong communication, safety, accountability, and a commitment to long-term client relationships.",
    },
    {
      q: "Does Orravan Mechanical provide residential HVAC services?",
      a: "No. Orravan Mechanical specializes in commercial mechanical and HVAC services and does not provide residential HVAC services.",
    },
  ],
} as const;
