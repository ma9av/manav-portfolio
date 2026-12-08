// Single place to configure the whole site. Components read from here; no copy is hard-coded in JSX.
// Anything in [BRACKETS] is a placeholder to replace.

export type NavItem = { id: string; number: string; label: string };
export type ExperienceDetails = {
  period: string;
  stack: string[];
  overview: string[];
  highlights: string[]; // keep to 3 or 4 short points
};
export type Experience = {
  slug: string; // detail page at /experience/[slug]
  dates: string;
  role: string;
  company: string;
  summary: string; // one line under the row on focus, and on the detail page
  details: ExperienceDetails;
};
export type ProjectPhoto = {
  src?: string; // put the file in /public, e.g. /projects/localbima-01.jpg
  alt: string;
  label: string; // shown on the placeholder when the image is missing
};
export type ProjectDetails = {
  year: string;
  role: string;
  stack: string[];
  overview: string[];
  highlights: string[];
  gallery: ProjectPhoto[]; // horizontal scroll strip on the case study page
};
export type Project = {
  slug: string; // the case study page lives at /projects/[slug]
  name: string;
  tag: string;
  summary: string; // short text shown in the preview
  visitUrl?: string; // green Visit button; omit when there is no live URL yet
  details: ProjectDetails; // content of the case study page
  url?: string;
  preview?: { src: string; alt: string }; // shown on hover (desktop) / when expanded (mobile)
  showPreviewOnDesktop?: boolean; // desktop: this row's preview is open by default; other rows preview on hover
};
export type StackGroup = { group: string; items: string[] };
export type Piece = {
  id: "circle" | "blob" | "triangle" | "disc";
  // where the piece starts before the entrance animation (SVG units) and how far it moves with the pointer
  from: { x: number; y: number; rotation: number };
  depth: number; // pointer parallax, px
  drift: { x: number; y: number }; // how far it moves apart while the hero scrolls away (SVG units, desktop only)
  origin: { x: number; y: number }; // rotation pivot for the entrance, the piece center (SVG units)
};

export const site = {
  meta: {
    title: "Manav | Full-stack developer",
    description:
      "Full-stack developer in Gujarat building insurance platforms end to end: Django, Next.js, React Native, and AWS.",
    url: "https://[YOUR-DOMAIN]",
    ogImage: "/og.png",
  },

  person: {
    name: "Manav",
    heroName: "Manav Panchal.", // the big hero headline
    role: "Full-stack developer",
    location: "Gujarat, India",
    tagline: "Full-stack developer from India , for the World. I build robust systems for your business.",
    photo: "/manav.webp", // optimized transparent cutout in /public (source: assets/manav.png)
    photoAlt: "Portrait of Manav Panchal",
    resume: "/resume.pdf", // public copy of assets/Manav_Panchal_Full_Stack_Resume.pdf
    phoneNumber: "+919737091852",
  },

  // Small UI strings that are not section content.
  labels: {
    resume: "Resume", // outline pill in the nav
    downloadResume: "Download resume",
    phoneNumber: "+919737091852",
    scroll: "Scroll",
    backToTop: "Back to top",
    homeBrand: "Manav, back to top", // accessible name of the rotating star in the header
    openMenu: "Open menu",
    primaryNav: "Primary",
    tickerSummary: "Technologies I work with",
    // tickerPause: "Pause",
    // tickerPlay: "Play",
    menuLabel: "Menu", // accessible name of the mobile menu dialog
    closeMenu: "Close menu",
    closeGlyph: "×",
  },

  nav: [
    { id: "about", number: "01", label: "About" },
    { id: "experience", number: "02", label: "Experience" },
    { id: "projects", number: "03", label: "Projects" },
    { id: "stack", number: "04", label: "Stack" },
    { id: "contact", number: "05", label: "Contact" },
  ] satisfies NavItem[],

  ticker: ["Django", "Next.js", "React Native", "PostgreSQL", "Redis", "AWS"],
  tickerSeparator: " / ",

  about: {
    bio: "Your single person IT team, who manages your business from frontend to backend.",
    skills: ["Backend systems", "Frontend apps", "APIs", "Cloud and deploy"],
  },

  experience: [
    {
      slug: "algoriya-tech",
      dates: "May 2025 to Present",
      role: "Full-stack developer",
      company: "Algoriya Tech",
      summary: "Building Localbima end to end: quotes, policies, agent app, and AWS.",
      details: {
        period: "May 2025 to Present",
        stack: ["Next.js", "Django", "Node.js", "React Native", "PostgreSQL", "Redis", "AWS"],
        overview: [
          "At Algoriya I own Localbima, a multi-insurer broking platform for real-time quotes, policy issuance, and renewals.",
          "Work spans the Next.js front end, Django and Node services, the React Native agent app, and the AWS stack that keeps it online.",
        ],
        highlights: [
          "Live quote and policy flows across multiple insurers",
          "POSP agent app with live commission filters",
          "Redis caching on RTO, pincode, and product lookups",
          "AWS EC2, S3, auto scaling, and IRDAI audit support",
        ],
      },
    },
    {
      slug: "growth-purple",
      dates: "Mar 2025 to Jun 2025",
      role: "Software Engineering Intern",
      company: "Growth Purple",
      summary: "Shipped full-stack features, API work, and LLM automation workflows.",
      details: {
        period: "Mar 2025 to Jun 2025",
        stack: ["Node.js", "Laravel", "TypeScript", "SQL"],
        overview: [
          "Internship focused on shipping full-stack features with Node.js, Laravel, TypeScript, and SQL.",
          "Also built AI automation workflows with external APIs and LLMs, plus day-to-day debugging and testing with the team.",
        ],
        highlights: [
          "Full-stack features from API to UI",
          "Backend integrations and performance fixes",
          "LLM-backed automation workflows",
        ],
      },
    },
  ] satisfies Experience[],

  // Sample copy for the previews and the case study pages. Replace with the real text.
  projects: [
    {
      slug: "localbima",
      name: "Localbima",
      tag: "Insurance Broking Portal",
      summary: "One place for brokers to manage clients, policies and renewals, built end to end from database to dashboard.",
      url: "https://localbima.com",
      visitUrl: "https://localbima.com",
      showPreviewOnDesktop: true,
      details: {
        year: "2025",
        role: "Full-stack developer",
        stack: ["Next.js", "Django", "Node.js", "PostgreSQL", "Redis", "AWS"],
        overview: [
          "Localbima connects multiple insurers for real-time quotes, policy issuance, and renewals on one broking platform.",
          "I own the Next.js front end, Django and Node services, a normalized insurer data layer, and Redis-backed lookups on AWS.",
        ],
        highlights: [
          "Multi-insurer quote and policy issuance",
          "Normalized vehicle, RTO, and pincode master data",
          "Redis on high-traffic quote lookups",
        ],
        gallery: [
          { src: "/projects/localbima-01.jpg", alt: "Localbima dashboard overview", label: "01 Dashboard" },
          { src: "/projects/localbima-02.jpg", alt: "Localbima policy list", label: "02 Policies" },
          { src: "/projects/localbima-03.jpg", alt: "Localbima client detail view", label: "03 Clients" },
          { src: "/projects/localbima-04.jpg", alt: "Localbima renewal workflow", label: "04 Renewals" },
        ],
      },
    },
    {
      slug: "polix",
      name: "Polix",
      tag: "CRM & Operations Management System",
      summary: "A CRM and operations system that keeps leads, tasks and day to day work of a team in a single workflow.",
      // visitUrl omitted until the live Polix URL is ready
      details: {
        year: "2025",
        role: "Full-stack developer",
        stack: ["React", "Node.js", "PostgreSQL"],
        overview: [
          "Polix is the internal CRM for leads, policies, and renewals used by operations teams beside Localbima.",
          "I built lead and policy tracking plus recurring renewal and follow-up workflows so the team spends less time chasing spreadsheets.",
        ],
        highlights: [
          "Lead and policy tracking for ops",
          "Automated renewal and follow-up reminders",
          "One workflow for day-to-day insurance ops",
        ],
        gallery: [
          { src: "/projects/polix-01.jpg", alt: "Polix pipeline board", label: "01 Pipeline" },
          { src: "/projects/polix-02.jpg", alt: "Polix task board", label: "02 Tasks" },
          { src: "/projects/polix-03.jpg", alt: "Polix operations dashboard", label: "03 Ops" },
          { src: "/projects/polix-04.jpg", alt: "Polix customer record", label: "04 Records" },
        ],
      },
    },
    {
      slug: "teksynk",
      name: "Teksynk",
      tag: "CRM for High Performance Sales Teams",
      summary: "A sales CRM built for speed: quick lead capture, clear pipelines and follow ups that do not slip.",
      // visitUrl omitted until the live Teksynk URL is ready
      details: {
        year: "2024",
        role: "Full-stack developer",
        stack: ["Go", "PostgreSQL", "Next.js", "Docker"],
        overview: [
          "Teksynk is a CRM for sales teams that move fast. It keeps the pipeline, the next action and the conversation history in one view.",
          "I owned the Go services, the pipeline board, and the Docker deploys that keep each rep's follow ups on one screen.",
        ],
        highlights: ["Fast lead capture and pipeline board", "Follow up reminders per rep", "Containerised deploys"],
        gallery: [
          { src: "/projects/teksynk-01.jpg", alt: "Teksynk lead capture", label: "01 Leads" },
          { src: "/projects/teksynk-02.jpg", alt: "Teksynk sales pipeline", label: "02 Pipeline" },
          { src: "/projects/teksynk-03.jpg", alt: "Teksynk follow up list", label: "03 Follow ups" },
          { src: "/projects/teksynk-04.jpg", alt: "Teksynk rep dashboard", label: "04 Dashboard" },
        ],
      },
    },
  ] satisfies Project[],

  projectsUi: {
    visitAria: "Visit the site of", // followed by the project name, opens in a new tab
    viewAria: "View the case study of", // followed by the project name
    expandSymbol: "+",
    collapseSymbol: "-",
  },

  // The case study page that the View button opens.
  projectPage: {
    basePath: "/projects",
    back: "All projects",
    backGlyph: "←",
    nextGlyph: "→",
    eyebrowSeparator: " / ",
    backHref: "/#projects",
    overviewTitle: "Overview",
    highlightsTitle: "Highlights",
    yearLabel: "Year",
    roleLabel: "Role",
    stackLabel: "Stack",
    visitLabel: "Visit site",
    nextLabel: "Next project",
    caseLabel: "Case study",
    galleryTitle: "Photos",
    galleryHint: "Scroll sideways",
  },

  // Experience detail pages opened from the Experience rows.
  experiencePage: {
    basePath: "/experience",
    back: "All experience",
    backGlyph: "←",
    nextGlyph: "→",
    eyebrowSeparator: " / ",
    backHref: "/#experience",
    overviewTitle: "Overview",
    highlightsTitle: "Highlights",
    periodLabel: "Period",
    roleLabel: "Role",
    stackLabel: "Stack",
    nextLabel: "Next role",
    caseLabel: "Experience",
    leavingLabel: "Leaving",
    openAria: "Open experience at", // followed by company
    viewLabel: "View", // resting affordance on each Experience row
  },

  stack: [
    { group: "Backend", items: ["Django", "Node.js", "PostgreSQL", "Redis"] },
    { group: "Frontend", items: ["Next.js", "React", "React Native"] },
    { group: "Infra", items: ["AWS", "Docker"] },
  ] satisfies StackGroup[],

  contact: {
    titleLines: ["Say", "hello."],
    email: "manavpanchal42@gmail.com",
    links: [
      { label: "GitHub", href: "https://github.com/manavpanchal" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/manavpanchal" },
    ],
  },

  footer: { text: "Manav, 2026" },

  // Design tokens, applied as CSS variables on <html> so they can be re-themed from here.
  theme: {
    paper: "#ECEAE4",
    paperDark: "#D9D5C9",
    ink: "#111111",
    orange: "#FF5A1F",
    orangeLight: "#FF8A5C",
    green: "#1F4D3A", // phone button in the contact section
    photoPlaceholder: "#8C897F", // stand-in head and shoulders when the hero photo is missing
    menuRule: "#444444", // divider between rows in the mobile menu
    shadowOffset: "6px",
  },

  // Hero layout knobs. Desktop: art is vertically centered in the hero; photo is centered in the cluster.
  hero: {
    artBottomOffsetDesktop: 161, // used only when artVerticalCenterDesktop is false
    artBottomOffsetMobile: 0, // px
    artVerticalCenterDesktop: true, // center the shape cluster in the hero instead of sitting on the bottom offset
    // Optical center sits a bit above 50% so the face lands near the middle of the viewport.
    artCenterOffsetPercent: -6,
    artWidthDesktop: { min: 460, vw: 42, max: 600 }, // clamp for the art box at 1100px+
    // Photo cutout frame inside the SVG box (percent of the art box). Centered and larger so the portrait matches the name.
    photoWidthPercent: 72,
    photoHeightPercent: 98,
    showScrollLabel: true,
  },

  // Entrance and interaction motion. Entrances are bouncy, interactions are snappy.
  motion: {
    entrance: {
      ease: "back.out(1.8)",
      duration: 0.9,
      stagger: 0.12,
      shadow: { duration: 0.4, startAt: 0.7 }, // shadow grows from 0,0 to its offset, starting at 70% of its piece
      photo: { fromY: 60, startAt: 0.6 }, // starts after 60% of the stagger window
      text: { fromY: 24, duration: 0.7, ease: "power3.out" },
    },
    parallax: { shadowBase: 6, shadowRange: 8, duration: 0.5, ease: "power2.out" }, // shadow shift = base - n * range
    drift: { scrub: 0.6, minWidth: 900 }, // scroll drift runs from this viewport width up
    reveal: { titleOffset: 40, bodyOffset: 24, duration: 0.7, ease: "power3.out", start: "top 80%" },
    menu: { duration: 0.4, ease: "power3.out", stagger: 0.05, itemOffset: 24, closeDuration: 0.2, closeStagger: 0.02 },
    cursor: { size: 22, hoverScale: 1.3, pressScale: 0.88, duration: 0.18 },
    // Orange star in every page header, replaces the name.
    brandStar: { size: 28, spinSeconds: 10 },
    scrollReveal: true,
    progressSquiggle: {
      enabled: true,
      topInset: 80, // px from the top and bottom of the viewport
      bottomInset: 80,
      rightDesktop: 14, // px from the right edge
      rightMobile: 6,
      wavelength: 16, // px
      amplitudeDesktop: 4, // px
      amplitudeMobile: 3,
      stroke: 1.5,
      widthDesktop: 12, // px
      widthMobile: 8,
      scrub: 0.3,
    },
    // One plain sheet turns when View is clicked. Strips stagger so the page bends a little.
    pageFlip: {
      cover: 0.12,
      duration: 1.25,
      ease: "power2.inOut",
      angle: -180,
      wash: 0.2,
      perspective: 1300,
      castPeak: 0.95,
      curveLead: 0.48,
    },
    // Experience rows: current page zooms out, next card pops then snaps (Barba/GSAP pattern).
    zoomPop: {
      outScale: 0.72,
      outDuration: 0.42,
      outEase: "power3.in",
      inFromScale: 0.55,
      inPeakScale: 1.04,
      inDuration: 0.55,
      inEase: "back.out(1.7)",
      snapDuration: 0.18,
      snapEase: "power2.out",
      overlap: 0.22,
      wash: 0.16,
    },
    marquee: { pxPerSecond: 40, pauseOnHover: false }, // user demand: strip keeps moving under the pointer
    pieces: [
      { id: "circle", from: { x: -150, y: 0, rotation: -30 }, depth: 10, drift: { x: -28, y: -10 }, origin: { x: 120, y: 118 } },
      { id: "blob", from: { x: 170, y: 40, rotation: 40 }, depth: 16, drift: { x: 30, y: 14 }, origin: { x: 210, y: 170 } },
      { id: "triangle", from: { x: -20, y: 150, rotation: -45 }, depth: 22, drift: { x: -12, y: 26 }, origin: { x: 84, y: 220 } },
      { id: "disc", from: { x: 60, y: -130, rotation: 90 }, depth: 28, drift: { x: 22, y: -22 }, origin: { x: 252, y: 68 } },
    ] satisfies Piece[],
  },

  features: {
    customCursor: true, // arrowhead cursor, mouse and trackpad users only
    tickerMarquee: true,
    scrollDrift: true, // pieces drift apart as the hero scrolls away, 900px and up only
    pointerParallax: true, // fine pointers only
    smoothScroll: false, // optional Lenis, off by default
  },
};

export type SiteConfig = typeof site;
