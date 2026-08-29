import type { NavigationLink } from "@/types/portfolio";

export const navigationLinks = [
  { id: "home", href: "#home" },
  { id: "projects", href: "#projects" },
  { id: "experience", href: "#experience" },
  { id: "community", href: "#community" },
  { id: "about", href: "#about" },
  { id: "skills", href: "#skills" },
  { id: "education", href: "#education" },
  { id: "contact", href: "#contact" },
] as const satisfies readonly NavigationLink[];
