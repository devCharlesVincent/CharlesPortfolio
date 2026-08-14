export type Achievement = {
  value: number;
  suffix: string;
  label: string;
};

export const achievements: Achievement[] = [
  { value: 3, suffix: "", label: "Featured Projects Shipped" },
  { value: 4, suffix: "mo", label: "Professional Internship" },
  { value: 3, suffix: "", label: "Scholarships & Awards" },
  { value: 20, suffix: "+", label: "Technologies Worked With" },
];
