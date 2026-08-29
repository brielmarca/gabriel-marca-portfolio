import type { Experience } from "@/types/portfolio";

export const experiences: readonly Experience[] = [
  {
    id: "fourFight",
    company: "4Four Fight Academy",
    priority: "primary",
    current: true,
    technologies: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "JWT / RBAC", "Docker Compose", "Redis", "Nginx / Cloudflare"],
  },
  {
    id: "norad",
    company: "Norad Capital",
    priority: "primary",
    current: true,
    technologies: ["React", "TypeScript", "Vite", "React Router", "Tailwind CSS", "Framer Motion", "Cloudflare Pages"],
  },
  {
    id: "upGames",
    company: "Up Games",
    priority: "supporting",
  },
  {
    id: "mentoring",
    company: "Independent Mentoring",
    priority: "supporting",
    current: true,
  },
];
