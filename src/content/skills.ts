export type Skill = { name: string; level: number };
export type SkillCategory = { id: string; label: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "React", level: 88 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 88 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Express", level: 80 },
      { name: "REST APIs", level: 88 },
      { name: "PHP", level: 60 },
      { name: "Laravel", level: 55 },
    ],
  },
  {
    id: "database",
    label: "Database",
    skills: [
      { name: "Firebase", level: 88 },
      { name: "MySQL", level: 78 },
      { name: "MongoDB", level: 70 },
      { name: "PostgreSQL", level: 65 },
    ],
  },
  {
    id: "programming",
    label: "Programming",
    skills: [
      { name: "Python", level: 78 },
      { name: "Java", level: 65 },
      { name: "C#", level: 55 },
      { name: "C++", level: 55 },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    skills: [
      { name: "React Native", level: 90 },
      { name: "Expo", level: 85 },
      { name: "Flutter", level: 82 },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 85 },
      { name: "Adobe XD", level: 60 },
      { name: "Postman", level: 85 },
      { name: "Android Studio", level: 78 },
      { name: "Docker", level: 55 },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    skills: [
      { name: "Firebase", level: 88 },
      { name: "Vercel", level: 82 },
      { name: "Netlify", level: 75 },
    ],
  },
  {
    id: "office",
    label: "Office",
    skills: [{ name: "Microsoft Office", level: 90 }],
  },
  {
    id: "other",
    label: "Other",
    skills: [
      { name: "UI/UX Design", level: 85 },
      { name: "Responsive Design", level: 90 },
      { name: "API Integration", level: 85 },
      { name: "Problem Solving", level: 92 },
      { name: "Team Collaboration", level: 90 },
      { name: "Technical Support", level: 88 },
      { name: "Version Control", level: 90 },
    ],
  },
];
