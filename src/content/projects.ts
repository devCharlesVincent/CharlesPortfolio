export type Project = {
  slug: string;
  title: string;
  tagline: string;
  cover: string;
  overview: string;
  features: string[];
  tech: string[];
  github?: string;
  demo?: string;
  timeline: string;
  role: string;
  challenges: string;
  solutions: string;
  impact: string;
  screenshots: string[];
  isPlaceholder?: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "risk-ponder",
    title: "Risk-Ponder",
    tagline: "Web & mobile emergency response and reporting system",
    cover: "/projects/risk-ponder/admin-analytics.png",
    overview:
      "Risk-Ponder is a cross-platform emergency response and incident reporting system built for the Municipality of Tayug. Citizens report incidents with photo evidence, live location, and even voice-dictated descriptions, while municipal responders triage and manage cases from a real-time analytics dashboard — including a full emergency hotline directory and predictive, per-barangay incident insights.",
    features: [
      "AI-assisted incident reporting: snap a photo and the app suggests the incident type (e.g. Fire) with a confidence score for the user to confirm",
      "Voice-to-text incident descriptions, auto-detected barangay-level geolocation, and up to 3 photos / 1 video per report",
      "Role-based access for citizens and municipal responders, with a live 'Report Emergency' quick-action and running Live Reports counter",
      "Safety & preparedness hub — first aid, earthquake, flood, and fire prevention guides, nearest evacuation center by distance, and FSIC guidance for local businesses",
      "Built-in Tayug emergency hotline directory (MDRRMO, BFP, Police, Health Office, etc.) — tap to call, long-press to copy",
      "Admin web dashboard with prescriptive recommendations and predictive incident-likelihood percentages by category, sourced from historical report data",
      "Incident detail view with an embedded live map, resolution workflow, and per-barangay / per-month analytics charts",
      "Offline-first submission with automatic sync and retry logic so reports aren't lost in low-connectivity areas",
      "Firebase Authentication and Firestore security rules enforcing citizen vs. responder access",
    ],
    tech: ["Flutter", "Firebase", "Firestore", "Firebase Auth", "Cloud Messaging", "Google Maps API"],
    // [PLACEHOLDER] Set this to the real repo URL once confirmed public — left
    // unset rather than guessed, since a wrong/private link is worse than none.
    github: undefined,
    demo: undefined,
    timeline: "Capstone Project — Academic Year 2025–2026",
    role: "Project Lead & Lead Programmer",
    challenges:
      "Field responders in Tayug often work in areas with unreliable connectivity, so incident reports and status updates couldn't depend on an always-on connection. Municipal staff also needed more than a raw report feed — they needed to know where to focus limited resources, which meant turning historical report data into something actionable rather than just a list.",
    solutions:
      "Designed an offline-first submission flow that queues reports locally and syncs automatically with retry logic once connectivity returns, so no report is lost. On the admin side, built a prescriptive/predictive analytics layer on top of Firestore report history — surfacing the most accident- and flood-prone barangays, month-over-month incident trends, and category-level likelihood percentages — so responders get a recommendation, not just raw numbers.",
    impact:
      "Delivered as a working system for municipal stakeholders, translating their requirements into an accessible, responsive UI across both the citizen-facing app and the admin analytics dashboard — with automated tests and CI checks added to keep the reporting pipeline stable under iteration.",
    screenshots: [
      "/projects/risk-ponder/mobile-home.jpg",
      "/projects/risk-ponder/mobile-instant-report.jpg",
      "/projects/risk-ponder/mobile-report-form.jpg",
      "/projects/risk-ponder/mobile-reports.jpg",
      "/projects/risk-ponder/mobile-infographs.jpg",
      "/projects/risk-ponder/mobile-hotlines.jpg",
      "/projects/risk-ponder/mobile-notifications.jpg",
      "/projects/risk-ponder/admin-dashboard.png",
      "/projects/risk-ponder/admin-analytics.png",
      "/projects/risk-ponder/admin-incident-detail.png",
    ],
  },
  {
    slug: "hris-easycom",
    title: "Cross-Platform HRIS",
    tagline: "Production HRIS mobile client — Easycom Japan Philippines Inc.",
    cover: "/projects/hris/home.png",
    overview:
      "During my internship at Easycom Japan Philippines Inc., I worked on a production Human Resource Information System, building and enhancing the cross-platform mobile client covering attendance, leave, payroll, and company announcements for employees and HR staff in an active Agile team.",
    features: [
      "Time In / Time Out attendance tracking with a live running timer and rendered-hours summary on the home screen",
      "Attendance history with This Week / This Month / custom date-range filters and per-entry detail view",
      "Leave of Absence (LOO) and Payroll modules alongside the core attendance flow",
      "Company announcements & system notifications feed (leadership programs, policy updates, maintenance windows)",
      "Figma-to-code translation into accessible, responsive interfaces",
      "RESTful API integration with client-side data sync and robust offline/online error handling",
      "Unit and integration test coverage wired into CI",
    ],
    tech: ["React Native", "TypeScript", "REST APIs", "Git", "CI"],
    github: undefined,
    demo: undefined,
    timeline: "Feb 2026 – May 2026 · Software Developer Intern",
    role: "Software Developer Intern",
    challenges:
      "The app needed to stay reliable for HR-critical workflows like attendance and payroll even under flaky network conditions, and the existing codebase required careful onboarding to avoid regressions while shipping new user-facing features.",
    solutions:
      "Implemented client-side data synchronization with retry and robust error handling to keep data integrity intact offline and online, authored unit/integration tests and automated CI checks to catch regressions early, and documented technical decisions and onboarding guides to speed up ramp-up for the team.",
    impact:
      "Shipped user-facing features that improved usability, increased test coverage across the mobile client, and reduced regressions — while collaborating through sprint planning, code reviews, and pair-debugging sessions in an Agile workflow.",
    screenshots: [
      "/projects/hris/home.png",
      "/projects/hris/attendance.png",
      "/projects/hris/notifications.png",
    ],
  },
  {
    slug: "noctra-perfume",
    title: "Noctra Perfume",
    tagline: "Brand website & storefront for a Tayug-based fragrance house",
    cover: "/projects/noctra/cover.jpg",
    overview:
      "Noctra Perfume is a premium brand website built for a home-based fragrance house in Tayug, Pangasinan that recreates iconic designer scents at an accessible price. Built from scratch with vanilla HTML, CSS, and JavaScript — no framework, no build step — with a full 25-scent catalog, category filtering, and a message-to-order flow into Facebook, Instagram, and SMS.",
    features: [
      "Full fragrance catalog (25 scents across Men/Women/Unisex) rendered dynamically from a single JS data source, so pricing and counts can never drift out of sync",
      "Live category filtering with accessible aria-live announcements ('Showing 8 Men scents') for screen reader users",
      "Click-to-reveal scent detail panels (mood/character tags + description) that work for mouse, keyboard, and touch — not just hover",
      "Autoplaying slow-motion hero video with a seamless crossfade loop and a static-poster fallback for reduced-motion users",
      "Scroll-triggered reveal animations (IntersectionObserver) and a subtle 3D tilt-on-hover effect on bestseller cards",
      "Direct-to-order flow: Message on Facebook / DM on Instagram / Text-to-order, plus a 3-step 'how to order' guide and an embedded map with real pickup/delivery info",
      "Fully responsive with a persistent mobile order bar, sticky header state, and a dedicated mobile nav",
      "Accessibility pass throughout: skip link, proper aria-expanded/aria-controls on interactive panels, keyboard and outside-click dismissal",
    ],
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "IntersectionObserver API", "Responsive Design"],
    github: "https://github.com/devCharlesVincent/NoctraPerfume",
    demo: "https://devcharlesvincent.github.io/NoctraPerfume/",
    timeline: "2026",
    role: "Web Designer & Developer",
    challenges:
      "With 25 products but only a handful of unique product photos on hand, a naive build would either show the wrong bottle for a scent or leave ugly gaps in the catalog grid. Hover-only interactions (the original design for scent detail panels) also don't work for touch or keyboard users, which would have shut out a chunk of real visitors.",
    solutions:
      "Built a shared neutral fallback image for scents without a dedicated photo yet, so the catalog never shows a mismatched bottle — paired with AI-generated placeholder shots for a few flagship scents until real product photography catches up. Replaced hover-only detail panels with a click/tap-to-toggle pattern backed by proper aria attributes, closing on Escape or an outside click, so the same interaction works across mouse, keyboard, and touch.",
    impact:
      "Gives a home-based fragrance business a fast, premium storefront presence (zero framework overhead, no backend to maintain) that funnels visitors directly into Facebook, Instagram, and SMS ordering — the channels the business actually runs on.",
    screenshots: [],
  },
];
