export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  period: string;
  category: "scholarship" | "competition" | "certification";
  image: string;
  isPlaceholder?: boolean;
};

export const certificates: Certificate[] = [
  {
    id: "ra-scholar",
    title: "RA Scholar",
    issuer: "Urdaneta City University",
    period: "2022 – 2026",
    category: "scholarship",
    image: "/certificates/ra-scholar.svg",
  },
  {
    id: "tulong-dunong",
    title: "Tulong Dunong Program Scholar",
    issuer: "Commission on Higher Education (CHED)",
    period: "2020 – 2026",
    category: "scholarship",
    image: "/certificates/tulong-dunong.svg",
  },
  {
    id: "it-olympics-python",
    title: "Python Programmer — IT Olympics 2025",
    issuer: "IT Olympics",
    period: "Nov 2025",
    category: "competition",
    image: "/certificates/it-olympics.svg",
  },
];
