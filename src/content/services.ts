export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const services: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    description: "End-to-end web apps — from data model to deployed UI — built for speed and maintainability.",
    icon: "Globe",
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description: "Pixel-accurate, accessible interfaces in React and Next.js with thoughtful motion and state.",
    icon: "LayoutTemplate",
  },
  {
    id: "backend-development",
    title: "Backend Development",
    description: "REST APIs, auth, and data layers with Node.js/Express, Firebase, or Laravel — built to scale.",
    icon: "Server",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "Wireframes to high-fidelity Figma systems, grounded in usability and brand consistency.",
    icon: "PenTool",
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    description: "Modernizing dated sites — performance, accessibility, and visual identity, without losing SEO.",
    icon: "Sparkles",
  },
  {
    id: "database-design",
    title: "Database Design",
    description: "Schema design and query optimization across MySQL, PostgreSQL, MongoDB, and Firestore.",
    icon: "Database",
  },
  {
    id: "api-development",
    title: "API Development",
    description: "Well-documented, versioned REST APIs designed for real client integration, not just demos.",
    icon: "Plug",
  },
  {
    id: "responsive-websites",
    title: "Responsive Websites",
    description: "One codebase that looks intentional from a 320px phone to an ultra-wide desktop monitor.",
    icon: "Smartphone",
  },
  {
    id: "portfolio-development",
    title: "Portfolio Development",
    description: "Personal brand sites built to convert recruiter attention into interviews.",
    icon: "UserRound",
  },
  {
    id: "business-websites",
    title: "Business Websites",
    description: "Marketing sites and small-business web presence — fast, SEO-ready, easy to maintain.",
    icon: "Building2",
  },
];
