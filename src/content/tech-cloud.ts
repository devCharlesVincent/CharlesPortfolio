export type TechNode = { name: string; category: "frontend" | "backend" | "mobile" | "database" | "tools" | "cloud" };

export const techCloudItems: TechNode[] = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS3", category: "frontend" },
  { name: "React Native", category: "mobile" },
  { name: "Expo", category: "mobile" },
  { name: "Flutter", category: "mobile" },
  { name: "Node.js", category: "backend" },
  { name: "Express", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "PHP", category: "backend" },
  { name: "Laravel", category: "backend" },
  { name: "Firebase", category: "database" },
  { name: "MySQL", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Postman", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Vercel", category: "cloud" },
  { name: "Netlify", category: "cloud" },
  { name: "Python", category: "backend" },
  { name: "Java", category: "backend" },
];

export const categoryColors: Record<TechNode["category"], string> = {
  frontend: "#00D4FF",
  mobile: "#33F3FF",
  backend: "#7F5AF0",
  database: "#c792ea",
  tools: "#ffffff",
  cloud: "#00D4FF",
};

// Not CSS-var driven (used inside a WebGL canvas + inline JS styles), so the
// light-mode palette needs its own deepened set — most importantly "tools",
// which would otherwise render pure white text on a near-white panel.
export const categoryColorsLight: Record<TechNode["category"], string> = {
  frontend: "#0284c7",
  mobile: "#0e7490",
  backend: "#6d28d9",
  database: "#9333ea",
  tools: "#1f2937",
  cloud: "#0284c7",
};
