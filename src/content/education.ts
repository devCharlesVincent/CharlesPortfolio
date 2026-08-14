export type EducationItem = {
  id: string;
  degree: string;
  school: string;
  period: string;
  notes: string[];
};

export const education: EducationItem[] = [
  {
    id: "bsit",
    degree: "Bachelor of Science in Information Technology",
    school: "Urdaneta City University, Urdaneta City",
    period: "Aug 2022 – Jun 2026",
    notes: [
      "Served as Lead Programmer and Project Leader for capstone thesis and various academic projects.",
      "RA Scholar throughout the program.",
    ],
  },
  {
    id: "bscpe",
    degree: "Bachelor of Science in Computer Engineering",
    school: "Urdaneta City University, Urdaneta City",
    period: "Aug 2020 – Jun 2022",
    notes: ["Learned about hardware and computer assembly before transferring into Information Technology."],
  },
];

export const capstone = {
  title: "Risk-Ponder: Web & Mobile Emergency Response & Reporting System",
  org: "Municipality of Tayug",
  stack: "Flutter, Firebase",
  summary:
    "A cross-platform emergency reporting system pairing a citizen-facing incident reporter (photo upload, geolocation, offline-first sync) with a real-time admin dashboard for municipal case management and response coordination.",
};

// [PLACEHOLDER] Not on the source resume — swap for your actual curriculum highlights.
export const relevantCoursework = [
  "Data Structures & Algorithms",
  "Web Systems & Technologies",
  "Mobile Application Development",
  "Database Management Systems",
  "Human-Computer Interaction",
  "Software Engineering",
  "Information Assurance & Security",
  "Systems Integration & Architecture",
];
