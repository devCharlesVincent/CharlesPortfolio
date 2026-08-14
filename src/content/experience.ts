export type ExperienceItem = {
  id: string;
  type: "internship" | "freelance" | "project" | "hackathon" | "certification";
  title: string;
  org: string;
  location?: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "easycom-intern",
    type: "internship",
    title: "Software Developer Intern",
    org: "Easycom Japan Philippines Inc.",
    location: "Makati City, Philippines",
    period: "Feb 2026 – May 2026",
    bullets: [
      "Built and enhanced a cross-platform mobile HRIS using React Native and TypeScript; translated Figma designs into accessible, responsive interfaces and shipped user-facing features that improved usability.",
      "Integrated RESTful APIs and implemented client-side data synchronization with retry and robust error-handling to ensure reliable offline/online behavior and data integrity.",
      "Authored unit and integration tests and added automated CI checks to increase test coverage and reduce regressions; triaged and resolved critical bugs to improve app stability.",
      "Collaborated in an Agile team using Git: participated in sprint planning, led code reviews and pair-debugging sessions to accelerate delivery while maintaining code quality.",
      "Implemented logging and error monitoring and documented technical decisions and onboarding guides to streamline future development and reduce ramp-up time.",
    ],
  },
  {
    id: "risk-ponder-capstone",
    type: "project",
    title: "Project Lead & Lead Programmer — Capstone",
    org: "Risk-Ponder (Municipality of Tayug)",
    location: "Tayug, Pangasinan",
    period: "Academic Year 2025–2026",
    bullets: [
      "Led development as Project Lead and Lead Programmer of a cross-platform emergency reporting and response system, delivering both web and mobile clients built with Flutter and Firebase.",
      "Implemented incident reporting with photo upload and geolocation, role-based access for citizens and municipal responders, and real-time push notifications to accelerate response coordination.",
      "Built an admin dashboard for case management and data visualization to help local officials monitor incidents and prioritize resources.",
      "Designed offline-first submission with automatic synchronization and retry logic to ensure reliable reporting in low-connectivity areas.",
      "Secured data using Firebase Authentication and Firestore rules, and improved stability by adding automated tests and CI checks.",
      "Worked directly with municipal stakeholders to translate requirements into accessible, responsive UIs, iterating on designs for usability.",
    ],
  },
  {
    id: "it-olympics-2025",
    type: "hackathon",
    title: "Python Programmer — IT Olympics 2025",
    org: "IT Olympics",
    period: "Nov 2025",
    bullets: [
      "Competed as a Python programmer in a timed, problem-solving format, applying algorithmic thinking and clean implementation under pressure.",
    ],
  },
];
